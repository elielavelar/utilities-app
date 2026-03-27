import { BadRequestException, Injectable } from '@nestjs/common';
import { PasswordOptionsDto } from './dto/password-options.dto';
import { randomInt } from 'node:crypto';
import { PasswordServiceInterface } from './interfaces/password-response.interface';

@Injectable()
export class PasswordService {
  private readonly charSets = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-=',
    similarChars: /[il1Lo0O]/g,
  };

  generate(options: PasswordOptionsDto): PasswordServiceInterface {
    this.validateLength(options);

    let charset = '';
    if (options.useUppercase) charset += this.charSets.uppercase;
    if (options.useLowercase) charset += this.charSets.lowercase;
    if (options.useNumbers) charset += this.charSets.numbers;
    if (options.useSymbols) charset += this.charSets.symbols;
    if (options.useSpaces) charset += ' ';

    if (options.excludeSimilarCharacters) {
      charset = charset.replace(this.charSets.similarChars, '');
    }

    if (charset.length === 0) {
      throw new BadRequestException(
        'Debes seleccionar al menos un tipo de caracteres.',
      );
    }

    let password = '';
    for (let i = 0; i < options.length; i++) {
      const randomIndex = randomInt(0, charset.length);
      password += charset.charAt(randomIndex);
    }

    if (!this.isValid(password, options)) {
      return this.generate(options);
    }

    console.log({ options });

    return {
      password,
      length: password.length,
      createdAt: new Date().toISOString(),
    };
  }
  private isValid(password: string, options: PasswordOptionsDto) {
    if (options.useUppercase && !/[A-Z]/.test(password)) return false;
    if (options.useLowercase && !/[a-z]/.test(password)) return false;
    if (options.useNumbers && !/[0-9]/.test(password)) return false;
    if (
      options.useSymbols &&
      !/[!@#$%^&*()_+~`|}{[\]:;?><,./\-=]/.test(password)
    )
      return false;
    if (options.useSpaces && !/ /.test(password)) return false;
    return !(
      options.excludeSimilarCharacters &&
      this.charSets.similarChars.test(password)
    );
  }

  private validateLength(options: PasswordOptionsDto) {
    const MAX_LENGTH = 128;
    if (options.length > MAX_LENGTH) {
      throw new BadRequestException(
        `La longitud máxima permitida es de ${MAX_LENGTH} caracteres.`,
      );
    }

    const activeOptionsCount = [
      options.useUppercase,
      options.useLowercase,
      options.useNumbers,
      options.useSymbols,
      options.useSpaces,
    ].filter(Boolean).length;

    if (options.length < activeOptionsCount) {
      throw new BadRequestException(
        `La longitud debe ser de al menos ${activeOptionsCount} caracteres para cumplir con las opciones seleccionadas.`,
      );
    }
  }
}
