const assetClassOrder = {
    Equities: 1,
    Macro: 2,
    Credit: 3
};

export const sortByTicker = (tableData, setTableData) => {
    const sorted = [...tableData].sort((a, b) =>
        a.ticker.localeCompare(b.ticker)
    );
    setTableData(sorted);
};

export const sortByPrice = (tableData, setTableData) => {
    const sorted = [...tableData].sort((a, b) => b.price - a.price);
    setTableData(sorted);
};

export const sortByAssetClass = (tableData, setTableData) => {
    const sorted = [...tableData].sort(
        (a, b) => assetClassOrder[a.assetClass] - assetClassOrder[b.assetClass]
    );
    setTableData(sorted);
};

export const getRowClass = (assetClass) => {
    switch (assetClass) {
        case "Equities":
            return "equities";
        case "Macro":
            return "macro";
        case "Credit":
            return "credit";
        default:
            return "";
    }
};