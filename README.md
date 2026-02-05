A simple chat app, to run with docker (frontend and backend), run the command:

`docker build -t chat-app .` 

And then:

`docker run -p 8000:8000 -p 5173:5173 chat-app`

Only one `.env` variable in the frontend portion is needed. Please specify the backend port. The variable name is `VITE_API_URL` and it is port number `8000`.