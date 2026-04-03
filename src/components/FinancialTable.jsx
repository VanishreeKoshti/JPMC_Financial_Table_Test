import React, { useState } from "react";
import { data } from "../data/mockData";
import "../App.css";
import { getRowClass, sortByAssetClass, sortByPrice, sortByTicker } from "./financialServices";
import { NEGATIVE, POSITIVE } from "./constants/financialConstants";

const FinancialTable = () => {
    const [tableData, setTableData] = useState(data);
    
    return (
        <div>
            <h2 style={{textAlign: "center"}}>Financial Instruments</h2>
            <table>
                <thead>
                    <tr>
                        <th onClick={() => sortByTicker(tableData, setTableData)}>Ticker</th>
                        <th onClick={() => sortByPrice(tableData, setTableData)}>Price</th>
                        <th onClick={() => sortByAssetClass(tableData, setTableData)}>Asset Class</th>
                    </tr>
                </thead>

                <tbody>
                    {tableData.map((item) => (
                        <tr key={item.ticker} className={getRowClass(item.assetClass)}>
                            <td>{item.ticker}</td>
                            <td className={item.price >= 0 ? POSITIVE : NEGATIVE}>
                                {item.price}
                            </td>
                            <td>{item.assetClass}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default FinancialTable;