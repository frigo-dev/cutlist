export const exitProcess = (code) => () => {
  process.exit(code);
};
