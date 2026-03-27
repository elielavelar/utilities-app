export class PasswordOptionsDto {
  length: number = 12;
  useUppercase: boolean = true;
  useLowercase: boolean = true;
  useNumbers: boolean = true;
  useSymbols: boolean = true;
  useSpaces: boolean = false;
  excludeSimilarCharacters: boolean = false;
}
