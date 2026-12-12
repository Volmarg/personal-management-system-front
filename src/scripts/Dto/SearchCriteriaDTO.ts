export default class SearchCriteriaDTO {
    public static readonly COMPARISON_MODE_EQUAL = "EQUAL";

    private _comparisonMode: string = SearchCriteriaDTO.COMPARISON_MODE_EQUAL;
    private _searchedKey: string;
    private _searchedValue: string | number;

    constructor(key: string, value: string = "", mode: string = SearchCriteriaDTO.COMPARISON_MODE_EQUAL) {
        this._comparisonMode = mode;
        this._searchedKey = key;
        this._searchedValue = value;
    }

    get comparisonMode(): string {
        return this._comparisonMode;
    }

    set comparisonMode(value: string) {
        this._comparisonMode = value;
    }

    get searchedKey(): string {
        return this._searchedKey;
    }

    set searchedKey(value: string) {
        this._searchedKey = value;
    }

    get searchedValue(): string | number {
        return this._searchedValue;
    }

    set searchedValue(value: string | number) {
        this._searchedValue = value;
    }
}