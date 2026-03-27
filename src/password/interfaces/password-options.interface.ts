export interface PasswordOptions {
  length: number;
  useUppercase: boolean;
  useLowercase: boolean;
  useNumbers: boolean;
  useSymbols: boolean;
  useSpaces?: boolean;
  excludeSimilarCharacters?: boolean;
}
