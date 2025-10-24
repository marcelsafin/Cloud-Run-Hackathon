# Optional: Custom Dockerfile for advanced setup
# Currently using pre-built image, but you can customize here if needed

FROM mcr.microsoft.com/devcontainers/typescript-node:1-20-bullseye

# Install additional tools if needed
RUN apt-get update && export DEBIAN_FRONTEND=noninteractive \
    && apt-get -y install --no-install-recommends \
    vim \
    curl \
    git

# Set up workspace
WORKDIR /workspace

# Optional: Pre-install global npm packages
RUN npm install -g \
    typescript \
    tsx \
    prettier \
    eslint

# Clean up
RUN apt-get autoremove -y && apt-get clean -y
