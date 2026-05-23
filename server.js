// Chargement des variables d'environnement depuis le fichier config/.env
require('dotenv').config({ path: './config/.env' });
const dns = require('dns');
dns.setServers(['8.8.8.8','1.1.1.1']);
// Importation d'Express pour créer le serveur
const express = require('express');
// Importation de Mongoose pour connecter et manipuler MongoDB
const mongoose = require('mongoose');
// Importation du modèle User
const User = require('./models/User');
// Création de l'application Express
const app = express();
// Middleware pour lire les données JSON envoyées dans les requêtes
app.use(express.json());
// Récupération du port depuis le fichier .env
const PORT = process.env.PORT || 5000;
// Connexion à la base de données MongoDB
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => { console.log('Connexion à MongoDB réussie');})
    .catch((error) => { console.error('Erreur de connexion à MongoDB :', error.message);});
// Route de test pour vérifier que le serveur fonctionne
app.get('/', (req, res) => { res.send('API REST fonctionne correctement');});
/* Route GET, Objectif : retourner tous les utilisateurs depuis la base de données */
app.get('/users', async (req, res) => {
    try {
        // Recherche de tous les utilisateurs
        const users = await User.find();
       // Envoi des utilisateurs au client
        res.status(200).json(users);} 
    catch (error) {
        // Gestion des erreurs serveur
        res.status(500).json({
            message: 'Erreur lors de la récupération des utilisateurs',
            error: error.message }); }});
/*Route POST ,Objectif : ajouter un nouvel utilisateur à la base de données*/
app.post('/users', async (req, res) => {
    try {
        // Récupération des données envoyées dans le body
        const { name, email, age } = req.body;
    // Création d'un nouvel utilisateur
    const newUser = new User({ name, email,age});
    // Sauvegarde de l'utilisateur dans MongoDB
    const savedUser = await newUser.save();
    // Envoi de l'utilisateur créé au client
    res.status(201).json(savedUser);} 
    catch (error) {
    // Gestion des erreurs
        res.status(400).json({
            message: "Erreur lors de l'ajout de l'utilisateur",
            error: error.message});}});
/* Route PUT, Objectif : modifier un utilisateur par son ID*/
app.put('/users/:id', async (req, res) => {
    try {
         // Récupération de l'ID depuis les paramètres de l'URL
        const { id } = req.params;
       // Mise à jour de l'utilisateur
        const updatedUser = await User.findByIdAndUpdate(
            id,
            req.body,
            {
               new: true, // Retourne l'utilisateur après modification
               runValidators: true // Applique les validations du schéma
            });
    // Vérification si l'utilisateur existe
    if (!updatedUser) {
        return res.status(404).json({
            message: 'Utilisateur non trouvé'}); }
    // Envoi de l'utilisateur modifié
    res.status(200).json(updatedUser);} 
    catch (error) {
    // Gestion des erreurs
    res.status(400).json({
        message: "Erreur lors de la modification de l'utilisateur",
        error: error.message});}});
/*Route DELETE ,Objectif : supprimer un utilisateur par son ID*/
app.delete('/users/:id', async (req, res) => {
    try {
        // Récupération de l'ID depuis les paramètres de l'URL
        const { id } = req.params;
       // Suppression de l'utilisateur
        const deletedUser = await User.findByIdAndDelete(id);
      // Vérification si l'utilisateur existe
        if (!deletedUser) {
            return res.status(404).json({ message: 'Utilisateur non trouvé'});}
     // Message de confirmation
        res.status(200).json({
            message: 'Utilisateur supprimé avec succès',
            user: deletedUser});}
        catch (error) {
        // Gestion des erreurs
        res.status(400).json({
            message: "Erreur lors de la suppression de l'utilisateur",
            error: error.message });}});
    // Lancement du serveur Express
    app.listen(PORT, () => {console.log(`Serveur lancé sur http://localhost:${PORT}`);});