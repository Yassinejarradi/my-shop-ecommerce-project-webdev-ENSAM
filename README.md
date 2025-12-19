🛒 Projet E-commerce – Application Web (React)
📌 Contexte du projet

Ce projet a été réalisé dans le cadre du module Front-End Development.
L’objectif principal était de concevoir et développer une application e-commerce moderne avec une partie client et une partie administration, en utilisant React pour le front-end et une API backend dédiée.

Le projet met l’accent sur :

la structuration d’une application React

la gestion de l’état (authentification, panier)

la navigation avec React Router

l’expérience utilisateur (UX)

la séparation des rôles (admin / utilisateur)

🎯 Objectifs du projet

Développer une application e-commerce fonctionnelle

Implémenter un système d’authentification

Gérer un panier d’achat dynamique

Séparer les accès administrateur et utilisateur

Concevoir une interface moderne et responsive

Appliquer les bonnes pratiques de développement front-end

👥 User Stories
🔹 Utilisateur (Client)

En tant qu’utilisateur, je peux créer un compte et me connecter

En tant qu’utilisateur, je peux consulter la liste des produits

En tant qu’utilisateur, je peux rechercher des produits via une barre de recherche

En tant qu’utilisateur, je peux consulter les détails d’un produit

En tant qu’utilisateur, je peux ajouter des produits au panier

En tant qu’utilisateur, je peux modifier les quantités dans le panier

En tant qu’utilisateur, je peux supprimer un produit du panier

En tant qu’utilisateur, je peux passer une commande

En tant qu’utilisateur, je peux me déconnecter

🔹 Administrateur

En tant qu’administrateur, je peux accéder à un espace dédié (Admin Panel)

En tant qu’administrateur, je peux consulter la liste des produits

En tant qu’administrateur, je peux ajouter un nouveau produit

En tant qu’administrateur, je peux modifier un produit existant

En tant qu’administrateur, je peux supprimer un produit

En tant qu’administrateur, je peux gérer les données sans accéder à la partie client

⚙️ Fonctionnalités implémentées
🔐 Authentification

Connexion utilisateur (login)

Gestion de session via un AuthContext

Protection des routes (ProtectedRoute)

Redirection automatique selon le rôle (user / admin)

🛍️ Catalogue de produits

Affichage des produits sur la page d’accueil

Composant ProductCard réutilisable

Page de détails produit (ProductDetails)

Recherche de produits via la navbar

🛒 Panier (Cart)

Ajout de produits au panier

Gestion des quantités

Suppression de produits

Calcul automatique du total

Affichage du nombre d’articles dans la navbar

Gestion globale via CartContext

🧭 Navigation

Navigation fluide avec React Router

Navbar unique contenant :

logo

barre de recherche

icône panier

bouton logout

lien admin (si admin)

🛠️ Administration

Layout dédié à l’administration

Accès protégé par rôle

Gestion des produits (CRUD)

Séparation claire entre interface admin et client

🧱 Architecture du projet
📁 Structure générale
<img width="326" height="827" alt="image" src="https://github.com/user-attachments/assets/cdee7b07-7dc4-4189-a3b7-89f72ce8a318" />

🧠 Choix techniques

React : composantisation et réutilisabilité

React Router : gestion des routes et navigation

Context API : gestion globale de l’état (authentification, panier)

Tailwind CSS (CDN) : rapidité de développement et design moderne

Vite : environnement de développement rapide

🛠️ Méthodologie de développement

La méthode suivie est une approche incrémentale :

Mise en place de la structure React

Configuration du routing

Implémentation de l’authentification

Création des pages principales

Gestion du panier avec Context API

Séparation admin / utilisateur

Amélioration de l’interface utilisateur

Refactorisation du code et nettoyage

Cette approche a permis de :

tester chaque fonctionnalité indépendamment

identifier rapidement les erreurs

améliorer progressivement la qualité du code

⚠️ Problèmes rencontrés et solutions
🔴 Problème 1 : Conflits Tailwind (PostCSS vs CDN)

Cause : incompatibilité entre Tailwind v4 et la configuration PostCSS

Solution : utilisation de Tailwind via CDN pour simplifier le projet

Justification : projet académique, priorité à la fonctionnalité

🔴 Problème 2 : Incohérence dans le CartContext

Cause : noms différents (cart, cartItems)

Solution : standardisation de l’API du contexte

Résultat : suppression des erreurs runtime (undefined.reduce)

🔴 Problème 3 : Layout confus (sidebar mal positionnée)

Cause : mélange de layouts et composants

Solution : suppression de la sidebar et centralisation des actions dans la navbar

Résultat : interface plus claire et plus professionnelle

🔴 Problème 4 : Routes imbriquées incorrectes

Cause : routes absolues dans des routes imbriquées

Solution : correction de la structure des routes React Router

✅ Résultats obtenus

Application e-commerce fonctionnelle

Interface moderne et responsive

Séparation claire des rôles

Code structuré et maintenable

Respect des objectifs pédagogiques du module

🚀 Améliorations possibles

Paiement en ligne (Stripe)

Historique des commandes

Dashboard admin avec statistiques

Système de notifications

Tests unitaires et end-to-end

Déploiement en production

🏁 Conclusion

Ce projet a permis de consolider les compétences en développement front-end avec React, notamment en matière de :

gestion de l’état global

structuration d’une application complexe

résolution de problèmes techniques

conception d’interfaces utilisateur modernes

Il constitue une base solide pour des projets e-commerce plus avancés et démontre une bonne maîtrise des concepts fondamentaux du développement web moderne.
