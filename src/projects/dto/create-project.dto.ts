import {
  IsString, IsOptional, IsArray, IsInt, Min, Max, MaxLength, MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

class AttachmentDto {
  @IsString() name: string;
  @IsString() url: string;
  @IsString() type: string;
}

export class CreateProjectDto {
  @ApiProperty() @IsString() @MinLength(3) @MaxLength(200) title: string;
  @ApiProperty() @IsString() @MinLength(10) description: string;
  @ApiProperty() @IsString() category: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional() @IsArray() @IsString({ each: true }) tags?: string[];

  @ApiPropertyOptional()
  @IsOptional() @IsInt() @Min(1) @Max(1000) testingSlots?: number;

  @ApiPropertyOptional()
  @IsOptional() @IsString() url?: string;

  @ApiPropertyOptional()
  @IsOptional() @IsString() idea?: string;

  @ApiPropertyOptional({ type: [AttachmentDto] })
  @IsOptional() @IsArray() attachments?: AttachmentDto[];
}
