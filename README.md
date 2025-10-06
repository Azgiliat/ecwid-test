# test
## Project Setup
### Running with Docker (Recommended)

1. **Create .env file from .env.example:**
   ```sh
   cp .env.example .env
   ```

   Edit `.env` and add your Ecwid store credentials:
   ```
   VITE_ECWID_STORE_ID=your_store_id_here
   VITE_ECWID_TOKEN=your_token_here
   ```

2. **Build and run the Docker container:**
   ```sh
   docker-compose up -d --build
   ```

3. **Access the application:**
   Open your browser and navigate to http://localhost

4. **Stop the container:**
   ```sh
   docker-compose down
   ```

5. **View logs:**
   ```sh
   docker-compose logs -f
   ```

### Local Development Setup

```sh
npm install
```

#### Compile and Hot-Reload for Development

```sh
npm run dev
```

#### Compile and Minify for Production

```sh
npm run build
```
