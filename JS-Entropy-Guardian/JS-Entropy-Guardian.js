/**
 * JS-Entropy-Guardian
 * Herramienta de auditoria de seguridad para validacion de entropia y generacio de secretos seguros.
 * * * Este script demuestra el uso de la API Web Crypto para operaciones 
 * criptográficas seguras en el lado del cliente.
 */

const EntropyGuardian = {
    /**
     * Genera un token o contraseña utilizando CSPRNG (Cryptographically Secure Pseudo-Random Number Generator).
     * Supera las limitaciones de seguridad de Math.random().
     */
    generateSecureSecret(length = 24) {
        const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+[]{}";
        let secret = "";
        
        // Creamos un array de valores de 32 bits sin signo
        const randomValues = new Uint32Array(length);
        
        // Llenado de valores con entropía real del sistema operativo
        window.crypto.getRandomValues(randomValues);
        
        for (let i = 0; i < length; i++) {
            secret += charset[randomValues[i] % charset.length];
        }
        
        return secret;
    },

    /**
     * Evalúa la fortaleza de una cadena basándose en la diversidad del set de caracteres y longitud.
     */
    auditStrength(input) {
        if (!input) return { score: 0, label: "Nulo" };

        let metrics = {
            hasUpper: /[A-Z]/.test(input),
            hasLower: /[a-z]/.test(input),
            hasNumber: /[0-9]/.test(input),
            hasSpecial: /[^A-Za-z0-9]/.test(input),
            length: input.length
        };

        // Cálculo de puntuación técnica
        let score = 0;
        if (metrics.length >= 16) score += 40;
        else if (metrics.length >= 12) score += 20;

        if (metrics.hasUpper && metrics.hasLower) score += 20;
        if (metrics.hasNumber) score += 20;
        if (metrics.hasSpecial) score += 20;

        let label = "Crítico";
        if (score >= 80) label = "Excelente";
        else if (score >= 60) label = "Seguro";
        else if (score >= 40) label = "Aceptable";

        return {
            entropyScore: `${score}/100`,
            securityLabel: label,
            metrics: metrics
        };
    }
};

// --- Demostración de Auditoría ---
const mySecret = EntropyGuardian.generateSecureSecret(32);
const auditResult = EntropyGuardian.auditStrength(mySecret);

console.log(`[+] Secreto generado: ${mySecret}`);
console.log(`[+] Resultado de auditoría:`, auditResult);