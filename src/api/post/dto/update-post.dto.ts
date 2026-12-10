import { PartialType } from '@nestjs/mapped-types';
import { IsArray, IsOptional, IsString } from 'class-validator';
import { Transform } from 'class-transformer';
import { CreatePostDto } from './create-post.dto';

export class UpdatePostDto extends PartialType(CreatePostDto) {
  // URLs des fichiers déjà enregistrés à conserver, envoyées en JSON
  // dans le FormData (une liste vide doit pouvoir être transmise)
  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value !== 'string') return value;
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  })
  @IsArray({ message: 'Liste des fichiers existants invalide' })
  @IsString({ each: true })
  existingFiles?: string[];
}
