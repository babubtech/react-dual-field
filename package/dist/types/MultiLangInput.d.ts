import React from "react";
import "./MultiLangInput.css";
type Language = {
    code: string;
    name: string;
};
type Option = {
    value: string;
    label: string;
};
type ValuesState = {
    [langCode: string]: {
        text: string;
        select: Option | null;
    };
};
interface MultiLangInputProps {
    label: string;
    required?: boolean;
    languages: Language[];
    options: Option[];
    onChange?: (values: ValuesState) => void;
}
declare const MultiLangInput: React.FC<MultiLangInputProps>;
export default MultiLangInput;
