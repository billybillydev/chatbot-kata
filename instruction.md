# Kata Chatbot

## Objectif
Créer un chatbot simple qui répond à des questions basiques en utilisant une architecture hexagonale avec Clean Architecture.

## Fonctionnalités attendues
- Répondre aux questions simples (qui, qu'est-ce que, etc.)
- Gérer une conversation de base
- Utiliser une base de connaissances statique
- Interface console simple

## Architecture requise
- **Domain Layer** : Entités, Use Cases, Interfaces
- **Application Layer** : Orchestration des use cases
- **Infrastructure Layer** : Implémentations concrètes
- **Interface Layer** : CLI ou API simple

## Technologies
- TypeScript
- Bun as package manager
- Architecture hexagonale
- Backend: Data Service as Cloudflare Worker
  - Hono
  - Zod for validation
  - Drizzle ORM for database access
  - D1 as database
  - KV for caching
  - Durable Objects for state
  - Queues for message processing
- Frontend: React Router
- @mosidev/dat for date manipulation

Utiliser bun catalog pour la cohesion des dépendances partagées (Zod, @mosidev/dat)

## Critères d'évaluation
- Respect de l'architecture hexagonale
- Séparation des responsabilités
- Code testable
- Documentation claire
