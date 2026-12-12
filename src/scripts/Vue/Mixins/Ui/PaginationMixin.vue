<script lang="ts">
import PaginationResultFilterConfigDTO from "@/scripts/Dto/Ui/PaginationResultFilterConfigDTO";
import SearchCriteriaDTO               from "@/scripts/Dto/SearchCriteriaDTO";

import BaseError from "@/scripts/Core/Error/BaseError";

/**
 * Provides logic for pagination component
 */
export default {
  name: "PaginationMixin",
  methods: {
    /**
     * Searches for an entry with given criteria, returns page number on which entry was found.
     * Only the first matching entry is considered, rest is ignored.
     */
    findPageWithEntry(searchDto: SearchCriteriaDTO, data: Array<Record<string|number, unknown>>, resultsPerPage: number): number {
      if (searchDto.comparisonMode !== SearchCriteriaDTO.COMPARISON_MODE_EQUAL) {
        throw new BaseError("Unsupported comparison mode: " + searchDto.comparisonMode);
      }

      if (!resultsPerPage) {
        throw new BaseError("Results per page cannot be empty!");
      }

      let page = 1;
      let countOnPage = 1;
      for (let dataChunk of data) {
        if (countOnPage > resultsPerPage) {
          countOnPage = 1;
          page++;
        }

        let foundValue = dataChunk[searchDto.searchedKey] ?? null;
        if (foundValue === searchDto.searchedValue) {
          return page;
        }

        countOnPage++;
      }

      throw new BaseError("No entry found for criteria: " + JSON.stringify(searchDto));
    },
    /**
     * @description will return shown results filtered by pagination change
     * > WARNING < the search results have to be filled via dto callback,
     *             additionaly search results have to be manually cleared before calling current method,
     */
    filterShownResultByPagination(dto: PaginationResultFilterConfigDTO) {
      let visibleResults = [] as Array<unknown>;
      let resultOffset   = (dto.currentPage-1) * dto.countOfResultsPerPage;

      let resultsCount = 0;
      for(let data of dto.dataArray){
        resultsCount++;

        if (dto.resultMatchingCallback && !dto.resultMatchingCallback(data)) {
          continue;
        }

        if(resultsCount <= resultOffset){
          continue;
        }

        if(visibleResults.length < dto.countOfResultsPerPage){
          visibleResults.push(data);
        }
      }

      return visibleResults;
    },
    /**
     * @description returns the index number based on provided data. Either returning the provided index or calculating
     *              the REAL index based on the pagination. This is especially needed for the paginated results,
     *              where the index is always between min-resultsPerPage on each page.
     */
    getPaginatedIndex(index: number, currentPage: number, resultsPerPage: number): number {
      if (index > resultsPerPage) {
        return index;
      }

      return index + (currentPage > 1 ? ((currentPage - 1) * resultsPerPage) : 0);
    }
  }
}
</script>