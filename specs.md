# Spécifications du Contrat Intelligent de NFT - Debugging Ducks

## Objectifs

L'objectif de cette première étape est de comprendre les fondamentaux des NFT sur Ethereum en utilisant la norme ERC-721. 
Nous allons définir les fonctionnalités du contrat intelligent et de l'interface utilisateur associée.

## Norme ERC-721

La norme ERC-721 est un standard pour les NFT (Non-Fungible Tokens) sur Ethereum. Elle permet :
- L'identification unique de chaque NFT.
- Le transfert de propriété de NFT entre utilisateurs.
- L'ajout de métadonnées, comme une image associée au NFT.

Il est essentiel que le contrat respecte cette norme afin d'assurer sa compatibilité avec les places de marché NFT et les portefeuilles Ethereum.

### Documentation ERC-721 :
- [ERC-721 Standard](https://eips.ethereum.org/EIPS/eip-721)
- [OpenZeppelin ERC-721 Implémentation](https://docs.openzeppelin.com/contracts/4.x/erc721)

---

## Fonctionnalités principales

### Contrat intelligent
Le contrat intelligent devra permettre les actions suivantes :
1. **Création (mint) d'un NFT** : Chaque NFT représentera une image de "debugging duck" stockée sur IPFS.
2. **Mise en vente d'un NFT** : Un propriétaire pourra fixer un prix pour son NFT.
3. **Achat d'un NFT** : Un utilisateur pourra acheter un NFT en envoyant des fonds.
4. **Transfert d'un NFT** : Un utilisateur pourra transférer son NFT à un autre portefeuille.
5. **Consultation des propriétés des NFT** : Chaque NFT possédera une image, un nom, une description et une adresse de propriétaire.

Le choix d'utiliser IPFS pour stocker les images garantit une meilleure décentralisation et assure que les fichiers restent accessibles indépendamment de toute plateforme centralisée.

### Rôles des utilisateurs
- **Vendeur** : Peut créer, mettre en vente et transférer un NFT.
- **Acheteur** : Peut acheter des NFT et les conserver dans son portefeuille.
- **Propriétaire** : Peut vendre ou transférer son NFT.

Ces rôles définissent clairement les interactions possibles entre les utilisateurs et garantissent une expérience fluide et sécurisée sur la plateforme.

---

## Propriétés des NFT
Chaque NFT possédera les attributs suivants :
- **ID unique** : Identifiant du NFT sur la blockchain.
- **Nom** : Nom de l'image du debugging duck.
- **Description** : Brève description de l'image.
- **URL de l'image** : Lien IPFS où l'image est stockée.
- **Propriétaire** : Adresse Ethereum du possesseur actuel.

L'ajout de métadonnées bien définies permet une meilleure identification et classification des NFT, rendant ainsi l'expérience utilisateur plus fluide.

---

## Interface Utilisateur (UI)
L'interface utilisateur Web3 (dApp) devra permettre :
1. **Connexion avec Metamask** pour interagir avec la blockchain Ethereum.
2. **Affichage de la collection de debugging ducks** disponibles sur la marketplace.
3. **Création d'un NFT** via un formulaire permettant d'uploader une image sur IPFS.
4. **Mise en vente d'un NFT** en définissant un prix.
5. **Achat de NFT** avec validation de transaction.
6. **Affichage des détails d'un NFT** (nom, description, propriétaire, prix, image).
7. **Historique des transactions** : suivi des achats et ventes effectués.

L'interface devra être intuitive et offrir des messages clairs sur l'état des transactions afin de guider l'utilisateur à chaque étape de son interaction avec le contrat.

---

Ainsi, ces éléments permettront d'assurer un bon niveau de clarté et de pertinence dans la conception du contrat et de l'application Web3, facilitant son implémentation et son adoption.

