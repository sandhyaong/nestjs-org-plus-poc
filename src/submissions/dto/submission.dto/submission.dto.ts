import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsEnum, IsString } from "class-validator";
import { SubmissionEntityType, Visibility } from "submissions/entity/submission.entity/submission.entity";

export class SubmissionDto {
    @ApiProperty({
    example: 'Improve the app performance',
    description: 'The title of the submission',
  })
  @IsString()
  title: string;

   @ApiProperty({
    example: 'The dashboard takes too long to load. Please optimize.',
    description: 'Detailed description of the submission',
  })
  @IsString()
  description: string;

  @ApiProperty({
    enum: SubmissionEntityType,
    example: SubmissionEntityType.PROPOSAL,
    description: 'Type of submission',
  })  
  @IsEnum(SubmissionEntityType)
  type: SubmissionEntityType;

    @ApiProperty({
    enum: Visibility,
    example: Visibility.PUBLIC,
    description: 'Visibility of the submission',
  })
  @IsEnum(Visibility)
  visibility: Visibility;

   @ApiProperty({
    example: false,
    description: 'Whether the submission is anonymous',
  })
  @IsBoolean()
  is_anonymous: boolean;
}
