# Gestion des produits: Spring Boot + MariaDB + Angular + Docker

## Tlansi (b'Docker)
    docker compose up --build -d
    docker compose logs -f backend

- Frontend: http://localhost
- API:      http://localhost:8082/api/products

## Weqef
    docker compose down        # yebqa l'data
    docker compose down -v     # yfas5 l'data

## Bla Docker (dev)
    # MariaDB lazem tkoun mchghola 3la localhost:3306 (db mydb, user appuser / apppass)
    cd backend  && mvn spring-boot:run
    cd frontend && npm install && npm start      # http://localhost:4200

## Notes
- Beddel l'passwords fil `.env` 9bal ma tdeployi.
- Ken port 80 mechghoul, beddel "80:80" l "8081:80" fil docker-compose.yml.

Presentation: [docs/produits-presentation.pptx](docs/produits-presentation.pptx)
