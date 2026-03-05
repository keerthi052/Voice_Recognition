export function smartParser(text) {

  text = text.toLowerCase();

  const data = {};

  const words = text.split(" ");

  let currentField = "";

  words.forEach((word) => {

    // NAME
    if (word === "name" || word === "பெயர்") {
      currentField = "name";
      data.name = "";
      return;
    }

    // ADDRESS
    if (word === "address" || word === "முகவரி") {
      currentField = "address";
      data.address = "";
      return;
    }

    // PHONE
    if (
      word === "number" ||
      word === "phone" ||
      word === "நம்பர்"
    ) {
      currentField = "phone";
      data.phone = "";
      return;
    }

    // VALUE
    if (currentField) {

      data[currentField] +=
        (data[currentField] ? " " : "") + word;

    }

  });

  return data;

}