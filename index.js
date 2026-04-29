const { parseRequirement } = require("./agents/parser");
const { generateReactCode } = require("./agents/generator");
const { validateCode } = require("./agents/validator");
const { autoFixCode } = require("./agents/fixer");
const fs = require("fs");
const path = require("path");

async function runFrontendAgent() {
  console.log("=== 前端工程自动化闭环 Agent 启动 ===\n");

  const requirement = `生成一个登录页面，包含邮箱、密码输入框，登录按钮，使用React+TS+Tailwind`;
  const parsedTask = parseRequirement(requirement);
  console.log("✅ 需求解析完成：", parsedTask);

  let code = generateReactCode(parsedTask);
  console.log("✅ 代码生成完成");

  const validateResult = validateCode(code);
  console.log("✅ 代码校验完成：", validateResult);

  if (validateResult.hasError) {
    code = autoFixCode(code, validateResult.errors);
    console.log("✅ 代码自动修复完成");
  }

  const outputDir = path.join(__dirname, "output");
  fs.mkdirSync(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, "LoginPage.tsx");
  fs.writeFileSync(outputPath, code, "utf-8");

  console.log("\n=== 自动化闭环执行完成 ===");
  console.log("生成文件路径：", outputPath);
}

runFrontendAgent();
