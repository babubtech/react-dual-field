import React from "react";
import "./BilingualSelect.css";
type Option = {
    value: string;
    label: string;
    labelAr: string;
};
interface BilingualSelectProps {
    label: string;
    required?: boolean;
    options: Option[];
    isMulti?: boolean;
    value: {
        en: any;
        ar: any;
    };
    onChange: (val: {
        en: any;
        ar: any;
    }) => void;
}
declare const BilingualSelect: React.FC<BilingualSelectProps>;
export default BilingualSelect;
