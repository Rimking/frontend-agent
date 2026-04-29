function validateCode(code) {
  const errors = [];

  if (!code.includes("min-h-screen")) {
    errors.push("缺少页面最小高度样式");
  }
  if (!code.includes("e.preventDefault()")) {
    errors.push("表单未阻止默认提交行为");
  }
  if (!code.includes("React.ChangeEvent")) {
    errors.push("输入框缺少TS类型定义");
  }

  return {
    hasError: errors.length > 0,
    errors,
  };
}

module.exports = { validateCode };
