
import date from 'date-and-time';
import bcrypt from 'bcrypt';
function subtractTimeFromDate(objDate: Date, intHours: number) {
    var numberOfMlSeconds = objDate.getTime();
    var addMlSeconds = (intHours * 60) * 60000;
    var newDateObj = new Date(numberOfMlSeconds - addMlSeconds);
    return newDateObj;
}
const getTime = () => {
    const now = subtractTimeFromDate(new Date(), 6);
    return date.format(now, 'YYYY/MM/DD HH:mm:ss');
}
const makeid = (length:number) => {
    let result = '';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    let counter = 0;
    while (counter < length) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
        counter += 1;
    }
    return result;
}

type JsonValue = string | number | boolean | null | JsonObject | JsonValue[];
interface JsonObject {
  [key: string]: JsonValue;
}

const maskAttributeValue = (json: JsonObject, attributes: string[], mask: string = "********"): JsonObject => {
    const maskedJson = JSON.parse(JSON.stringify(json));

    function maskAttribute(jsonObj: JsonObject): void {
        for (let key in jsonObj) {
            if (typeof jsonObj[key] === 'object' && jsonObj[key] !== null) {
                maskAttribute(jsonObj[key] as JsonObject);
            } else if (attributes.includes(key)) {
                jsonObj[key] = mask;
            }
        }
    }

    maskAttribute(maskedJson);
    return maskedJson;
};

const saltRounds = 10; // Número de rondas de hashing

//userPassword es el texto en claro
const encryptHash = async (userPassword:string) => {
    const salt = await bcrypt.genSalt(saltRounds);
    const hash = await bcrypt.hash(userPassword, salt);
    return hash;
};
//userPassword es el texto en claro y hash es el pass cifrado en el storage
// regresa true si son iguales los 2 passwords en hash
const compareHash = async (userPassword:string, hash:string) => {
    const result = await bcrypt.compare(userPassword, hash);
    return result;
};


export { getTime, makeid, maskAttributeValue, encryptHash, compareHash };
  