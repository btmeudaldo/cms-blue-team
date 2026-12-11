import { globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextVitals,
  // Informes y artefactos generados (Playwright, export estático): no son código fuente.
  globalIgnores(["playwright-report/**", "test-results/**", "out/**", ".next/**", "scratch/**"]),
];

export default eslintConfig;
