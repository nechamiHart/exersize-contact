/**
 * save contact in storage
 * @param {str} key 
 * @param {any} value 
 */

export const saveToStorage = (key,value) => {
    const str=JSON.stringify(value);
    localStorage[key]=str;
};

/**
 * load contact from storage
 * @param {str} key 
 * @returns 
 */
export const loadFromStorage = (key) => {
    const stObject=localStorage[key];
    if (stObject)
    {
    return JSON.parse(stObject)
    }
    else
        return null;
}


