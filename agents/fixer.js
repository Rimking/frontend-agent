function autoFixCode(code, errors) {
  let fixedCode = code;
  errors.forEach((err) => {
    if (err === "表单未阻止默认提交行为") {
      fixedCode = fixedCode.replace(
        "const handleSubmit = (e: React.FormEvent) => {",
        "const handleSubmit = (e: React.FormEvent) => { e.preventDefault();",
      );
    }
  });
  return fixedCode;
}

module.exports = { autoFixCode };
