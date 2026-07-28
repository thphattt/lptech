import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  {
    name: "lptech/phan-tang",
    rules: {
      /**
       * Ép phân tầng bằng máy, đừng ép bằng kỷ luật.
       * Chiều phụ thuộc: app → sections → ui; tất cả được dùng lib;
       * lib không bao giờ import ngược lên component.
       *
       * Quy tắc không được lint kiểm tra là quy tắc sẽ bị phá vào tuần thứ ba.
       */
      "import/no-restricted-paths": [
        "error",
        {
          zones: [
            {
              target: "./src/lib",
              from: "./src/components",
              message: "lib không được import component — phụ thuộc chỉ đi một chiều.",
            },
            {
              target: "./src/lib",
              from: "./src/app",
              message: "lib không được import từ app.",
            },
            {
              target: "./src/components/ui",
              from: "./src/components/sections",
              message: "ui không biết gì về domain — không import từ sections.",
            },
            {
              target: "./src/components",
              from: "./src/app",
              message: "component không được import từ app.",
            },
          ],
        },
      ],

      /**
       * Luật 2: mọi điều hướng đi qua bản bọc của next-intl.
       * Dùng next/link trực tiếp sẽ ra URL không có prefix locale và không
       * dịch slug bản địa hóa — hỏng âm thầm, không có cảnh báo nào.
       */
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "next/link",
              message: "Dùng { Link } từ '@/i18n/navigation'.",
            },
            {
              name: "next/navigation",
              importNames: ["redirect", "permanentRedirect", "useRouter", "usePathname"],
              message: "Dùng bản bọc trong '@/i18n/navigation'.",
            },
          ],
        },
      ],
    },
  },

  // Bản bọc navigation là nơi DUY NHẤT được phép chạm vào API gốc.
  {
    name: "lptech/navigation-wrapper",
    files: ["src/i18n/navigation.ts"],
    rules: { "no-restricted-imports": "off" },
  },

  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
