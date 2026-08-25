import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { SearchService } from './search.service';

@ApiTags('search')
@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get()
  @ApiOperation({ summary: 'Search projects and users' })
  @ApiQuery({ name: 'q', required: true })
  async search(@Query('q') q: string) {
    return this.searchService.search(q || '');
  }
}
