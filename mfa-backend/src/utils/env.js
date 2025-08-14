const getEnv = (key, defaultValue) => {
    const value = process.env[key] || defaultValue

    if (value === 'undefined') {
        throw new Error(`La variable d'environnement ${key} n'est pas définie`)
    }

    return value
}

export const PORT = getEnv("PORT", 8000)
export const NODE_ENV = getEnv("NODE_ENV", "development")
export const SECRET_KEY = getEnv("NODE_ENV", "my-session-secret")
export const MONGO_URI = getEnv("MONGO_URI")
export const APP_ORIGIN = getEnv("APP_ORIGIN")
export const BASE_PATH = getEnv("BASE_PATH")
