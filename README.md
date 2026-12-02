# Ripassone TPSI 5F - Playlist

Applicazione full stack: MySQL + Flask + Angular + Git.

## Come si avvia
- Database: eseguire backend/db/schema.sql (database musica)
- Backend: cd backend && flask --app app run --debug
- Frontend: cd frontend && ng serve --proxy-config proxy.conf.json

## API (Flask)
- GET /api/brani : lista dei brani
- GET /api/brani/<id> : dettaglio di un brano (404 se non esiste)
- POST /api/playlist : crea una playlist con i suoi brani (201)

## Pagine (Angular)
- / : lista dei brani
- /brano/:id : dettaglio di un brano
- /selezione : brani scelti, totale minuti e salvataggio della playlist
