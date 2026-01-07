# Containerizing a React App

This guide focuses on building and running a React app in Docker for production, 
using a non-root user suitable for Kubernetes.

## Assumptions & Prerequisites

* You have a React app in a project folder with a package.json and a build script (e.g. npm run build or yarn build).
* Docker is installed on your machine (Docker Desktop, or Docker Engine).
* Basic familiarity with terminal/CLI.

## Files You'll Create

1. [.dockerignore](.dockerignore) (to speed builds and keep images small)
2. [Dockerfile](Dockerfile) (for production multi-stage build)
3. [docker-compose.yaml](/deploy/docker-compose.yaml) (for testing the new image) 

## Build and Run the Production Image Locally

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

## Upload Image to Registry

Once the production image has been built and tested locally, 
the next step is to upload it to a container registry 
so it can be deployed on the Icomera Mobile Platform (IMP). 
This ensures the image is accessible to the Kubernetes cluster during deployment.

### Steps:

#### 1. Choose a registry

Use a trusted container registry such as:

* Docker Hub
* AWS Elastic Container Registry (ECR)
* Azure Container Registry (ACR)
* Google Container Registry (GCR)
* Or your organization’s private registry.

#### 2. Tag the image

Tag the image with the registry URL and version:

```shell
docker tag mobiles:0.0.1 <registry-url>/<namespace>/mobiles:0.0.1
docker tag mobiles:0.0.1 <registry-url>/<namespace>/mobiles:latest
```

#### 3. Authenticate to the registry

Log in using your credentials or token:

```shell
docker login <registry-url>
```

#### 4. Push the image

Upload the image to the registry:

```shell
docker push <registry-url>/<namespace>/mobiles:0.0.1
docker push <registry-url>/<namespace>/mobiles:latest 
```

> **Important Notes**:  
> Always use explicit version tags (e.g., `mobiles:0.0.1`) in addition to any other tags like `latest`. 
> This ensures reproducibility and traceability across deployments.
> If using a private registry, provide authentication details to *Icomera* for deployment. 
