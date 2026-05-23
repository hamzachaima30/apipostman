// Importation de mongoose pour créer le schéma et le modèle
const mongoose = require('mongoose');
// Création du schéma User
// Ce schéma définit la structure des documents dans la collection users
const userSchema = new mongoose.Schema(

    { // Le nom de l'utilisateur est obligatoire
        name: {
            type: String,
            required: true,
            trim: true },
      // L'email de l'utilisateur est obligatoire et unique
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true},
      // L'âge de l'utilisateur est optionnel
        age: {
            type: Number,
            min: 0}},
    { // Ajoute automatiquement createdAt et updatedAt
    timestamps: true});
// Création et exportation du modèle User
// Le modèle permet de manipuler la collection users dans MongoDB
module.exports = mongoose.model('User', userSchema);