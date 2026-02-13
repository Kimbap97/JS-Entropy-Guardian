# 🛡️ JS-Entropy-Guardian
**Auditoría de Seguridad y Generación Criptográfica en JavaScript**

Este proyecto demuestra la implementación de estándares de seguridad de nivel industrial para la gestión de secretos en el lado del cliente. Desarrollado como parte de mi portafolio profesional en el sector de **Tecnología de la Información**.

## 🔍 Descripción Técnica
A diferencia de las implementaciones estándar que utilizan funciones pseudo-aleatorias predecibles, este toolkit utiliza la **Web Crypto API**. El objetivo es garantizar que cualquier secreto generado posea la entropía necesaria para resistir ataques de fuerza bruta y predicción de patrones.

## 🛠️ Características Principales
* **CSPRNG Implementation**: Uso de `window.crypto.getRandomValues` para una aleatoriedad real.
* **Entropy Audit**: Motor de evaluación que analiza la complejidad de las credenciales basado en diversidad de caracteres y longitud.
* **Zero Dependencies**: Código limpio en Vanilla JavaScript, listo para ser integrado en entornos de hardening web.

## 🚀 Uso
1. Clonar el repositorio.
2. Ejecutar `entropy_guardian.js` en cualquier entorno de navegador moderno o motor compatible con Web Crypto.

---
