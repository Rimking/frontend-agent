function parseRequirement(requirement) {
  const fields = [];
  if (requirement.includes("邮箱")) fields.push("email");
  if (requirement.includes("密码")) fields.push("password");

  return {
    pageName: "LoginPage",
    framework: "React",
    language: "TypeScript",
    style: "TailwindCSS",
    components: ["Input", "Button"],
    formFields: fields,
    requirement,
  };
}

module.exports = { parseRequirement };
