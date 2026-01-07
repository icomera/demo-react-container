# Containerizing a React App

This guide focuses on building and running a React app in Docker for production with a non-root user suitable for Kubernetes.

## Assumptions & prerequisites

* You have a React app in a project folder with a package.json and a build script (e.g. npm run build or yarn build).
* Docker is installed on your machine (Docker Desktop, or Docker Engine).
* Basic familiarity with terminal/CLI.

## Files you'll create

1. [.dockerignore](.dockerignore) (to speed builds and keep images small)
2. [Dockerfile](Dockerfile) (for production multi-stage build)
3. [docker-compose.yaml](/deploy/docker-compose.yaml) (for testing the new image) 

## Build and run the production image locally

Build the image (from project root):

```shell
docker build -t mobiles:0.0.1.
``` 

The [docker-compose.yaml](/deploy/docker-compose.yaml) file includes a volume mapping for `config.json`,
which specifies the API endpoint the application should use. 
This approach is necessary because the application is built as static files for production 
rather than running in development mode.

During the build process, all settings are baked into the image, 
meaning environment variables cannot be changed at runtime in a React application once it has been built.

To enable runtime configuration, we mount `config.json` in the public directory of the container. 
The application then [reads this configuration](/src/config/settings.js) at startup 
to determine the correct API URL.

From the folder where you placed docker-compose.yaml (and the required config.json), start the container:

```shell
docker compose up -d
```

Open http://localhost:8080. 