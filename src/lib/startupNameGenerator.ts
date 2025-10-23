import * as ort from "onnxruntime-web";

const chars = [
  "\n",
  " ",
  "!",
  "&",
  "'",
  "(",
  ")",
  ",",
  "-",
  "/",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "\xa0",
  "®",
  "Å",
  "á",
  "ã",
  "é",
  "ö",
  "Ē",
  "–",
  "𐂂",
  "💰",
  "💸",
  "🦜",
];

const stoi = Object.fromEntries(chars.map((ch, i) => [ch, i]));
const itos = Object.fromEntries(Object.entries(stoi).map(([k, v]) => [v, k]));

const encode = (s: string) => s.split("").map((c) => stoi[c]);
const decode = (l: number[]) => l.map((i) => itos[i]).join("");

let session: ort.InferenceSession | null = null;

export async function initModel() {
  if (!session) {
    session = await ort.InferenceSession.create("/model/bigram_model.onnx");
  }
}

export async function generateName(prompt: string, maxNewTokens: number = 100) {
  if (!session) {
    throw new Error("Model not initialized");
  }

  const context = encode(prompt);
  //   let generated = context;
  const generated: number[] = [];

  for (let i = 0; i < maxNewTokens; i++) {
    // const inputTensor = new ort.Tensor("int64", new BigInt64Array(generated), [
    //   1,
    //   generated.length,
    // ]);
    const inputTensor = new ort.Tensor(
      "int64",
      new BigInt64Array(generated.map(BigInt)),
      [1, generated.length]
    );
    const output = await session.run({ input: inputTensor });
    const logits = output.logits.data || [0];

    // Implement your sampling logic here
    // For simplicity, let's just take the argmax
    // const nextToken = logits.indexOf(Math.max(...logits));
    // const logitsArray = Array.from(logits.data as Float32Array, x => Number(x));
    // const nextToken = logitsArray.indexOf(Math.max(...logitsArray));
    const logitsArray = Array.isArray(logits) ? logits : Array.from(logits as ArrayLike<number>);
    const nextToken = logitsArray.indexOf(Math.max(...logitsArray));
    // const logitsArray = Array.from(logits);
    // const nextToken = logitsArray.indexOf(Math.max(...logitsArray));

    generated.push(nextToken);


    if (nextToken === stoi["\n"]) {
      break;
    }
  }

  return decode(generated.slice(context.length));
}
