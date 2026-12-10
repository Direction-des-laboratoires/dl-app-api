import { IsDateString, IsInt, IsNotEmpty, IsOptional, IsUrl, Min, ValidateIf } from 'class-validator';
import { Transform } from 'class-transformer';
import { PostTypesEnum } from 'src/utils/enums/post.enum';

export class CreatePostDto {
  @IsNotEmpty({ message: 'Le titre est requis' })
  @Transform(({ value }) => (typeof value === 'string' ? value?.trim() : value))
  title: string;

  @IsNotEmpty({ message: 'La description est requise' })
  @Transform(({ value }) => (typeof value === 'string' ? value?.trim() : value))
  description: string;

  @IsOptional()
  @Transform(({ value }) =>
    value === '' || value === undefined ? undefined : value,
  )
  type?: string;

  @ValidateIf((o) => o.type === PostTypesEnum.EVENT)
  @IsNotEmpty({ message: "La date d'événement est requise pour les événements" })
  @Transform(({ value }) =>
    value === '' || value === undefined ? undefined : value,
  )
  eventDate?: string;

  @ValidateIf((o) => o.type === PostTypesEnum.LIVE)
  @IsNotEmpty({ message: 'Le lien est requis pour un live' })
  @IsUrl({ require_protocol: true }, { message: 'Le lien doit être une URL valide (https://…)' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  link?: string;

  @ValidateIf((o) => o.type === PostTypesEnum.LIVE)
  @IsNotEmpty({ message: "L'heure de début est requise pour un live" })
  @IsDateString({}, { message: "L'heure de début est invalide" })
  liveStart?: string;

  @ValidateIf((o) => o.type === PostTypesEnum.LIVE)
  @IsNotEmpty({ message: "L'heure de fin est requise pour un live" })
  @IsDateString({}, { message: "L'heure de fin est invalide" })
  liveEnd?: string;

  // Index du fichier de couverture (image ou vidéo), placé en tête de `files`
  @IsOptional()
  @Transform(({ value }) => (value === '' || value === undefined ? undefined : Number(value)))
  @IsInt({ message: 'Index de couverture invalide' })
  @Min(0, { message: 'Index de couverture invalide' })
  coverIndex?: number;
}
