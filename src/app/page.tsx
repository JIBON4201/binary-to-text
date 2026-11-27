'use client';

import { useCallback, useState } from "react";

import { binaryToText, textToBinary } from "@/lib/conversion";

type Mode = "binary-to-text" | "text-to-binary";

export default function Home() {
  const [mode, setMode] = useState<Mode>("binary-to-text");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied">("idle");

  const isBinary = mode === "binary-to-text";

  const convert = useCallback(() => {
    setCopyStatus("idle");
    setError("");

    if (isBinary) {
      const { result, error: err } = binaryToText(input);
      setError(err ?? "");
      setOutput(result ?? "");
    } else {
      const { result, error: err } = textToBinary(input);
      setError(err ?? "");
      setOutput(result ?? "");
    }
    }, [input, isBinary]);

  const clear = useCallback(() => {
    setInput("");
    setOutput("");
    setError("");
    setCopyStatus("idle");
  }, []);

  const loadSample = useCallback(() => {
    setCopyStatus("idle");
    setError("");

    if (isBinary) {
      const sample = "01001000 01101001";
      setInput(sample);
      const { result } = binaryToText(sample);
      setOutput(result ?? "");
    } else {
      const sample = "Hello World";
      setInput(sample);
      const { result } = textToBinary(sample);
      setOutput(result ?? "");
    }
    }, [isBinary]);

  const swapDirection = useCallback(() => {
    setMode((current) =>
      current === "binary-to-text" ? "text-to-binary" : "binary-to-text",
    );
    setInput("");
    setOutput("");
    setError("");
    setCopyStatus("idle");
  }, []);

  const copyResult = useCallback(async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopyStatus("copied");
      setTimeout(() => setCopyStatus("idle"), 2000);
    } catch {
      // Clipboard access unavailable in this environment.
    }
  }, [output]);

  const onInputChange = useCallback(
    (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      setInput(event.target.value);
      setOutput("");
      setError("");
      setCopyStatus("idle");
    },
    [],
  );

  const inputLabel = isBinary ? "Binary Input" : "Text Input";
  const inputPlaceholder = isBinary
    ? "Enter binary code (e.g. 01001000 01101001)"
    : "Enter your text here...";
  const outputLabel = isBinary ? "Converted Text" : "Binary Output";
  const outputPlaceholder = isBinary
    ? "Converted text will appear here..."
    : "Binary output will appear here...";

  return (
    <main className="flex-1">
      <section className="py-10 sm:py-16 text-center">
        <div className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#2563EB] p-2 mb-6">
          <div className="flex-1 h-8 w-8 rounded bg-[#14213D] flex items-center justify-center">
            <svg className="w-5 h-5 text-[#2563EB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="4" ry="4" />
              <line x1="8" y1="8" x2="16" y2="8" />
              <line x1="8" y1="12" x2="12" y2="12" />
              <line x1="14" y1="12" x2="16" y2="12" />
              <line x1="8" y1="16" x2="10" y2="16" />
              <line x1="12" y1="16" x2="14" y2="16" />
              <path d="M8 8v4M16 8v4" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-white leading-none">Binary</span>
          <span className="text-sm font-semibold text-[#14213D] leading-none">Converter</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Binary to Text Converter
        </h1>
        <p className="mt-4 text-lg text-[#4b5563]">
          Convert binary code into readable text instantly. Free, fast, and
          easy to use.
        </p>
        <h2 className="mt-6 text-xl sm:text-2xl font-semibold text-[#14213D]">
          Free Online Binary Translator
        </h2>
      </section>

      <section className="px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-2xl">
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-6 sm:p-8 shadow-sm">
            <div
              role="radiogroup"
              aria-label="Conversion direction"
              className="flex items-center gap-1 mb-6"
            >
              <button
                role="radio"
                aria-checked={isBinary}
                type="button"
                onClick={() => setMode("binary-to-text")}
                className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all ${
                  isBinary
                    ? "border-[#E5E7EB] bg-[#2563EB] text-white shadow-sm"
                    : "border-transparent bg-transparent text-[#14213D] hover:bg-[#E5E7EB]"
                }`}
              >
                Binary to Text
              </button>
              <button
                role="radio"
                aria-checked={!isBinary}
                type="button"
                onClick={() => setMode("text-to-binary")}
                className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all ${
                  !isBinary
                    ? "border-[#E5E7EB] bg-[#2563EB] text-white shadow-sm"
                    : "border-transparent bg-transparent text-[#14213D] hover:bg-[#E5E7EB]"
                }`}
              >
                Text to Binary
              </button>
            </div>

            <form onSubmit={(event) => { event.preventDefault(); convert(); }} className="space-y-4">
              <div>
                <label
                  htmlFor="converter-input"
                  className="block mb-1.5 text-sm font-medium text-[#14213D]"
                >
                  {inputLabel}
                </label>
                <textarea
                  id="converter-input"
                  rows={isBinary ? 8 : 6}
                  spellCheck={false}
                  autoCapitalize="none"
                  autoCorrect="off"
                  autoComplete="off"
                  value={input}
                  onChange={onInputChange}
                  placeholder={inputPlaceholder}
                  className="block w-full rounded-lg border border-[#E5E7EB] bg-white p-4 font-mono text-sm text-[#14213D] focus-visible:ring-2 focus-visible:ring-[#2563EB] transition-colors"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1D4ED8] active:bg-[#1C45C8] focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 transition-colors"
                >
                  Convert
                </button>
                <button
                  type="button"
                  onClick={clear}
                  className="rounded-lg border border-[#E5E7EB] bg-white px-6 py-2.5 text-sm font-medium text-[#14213D] hover:bg-[#E5E7EB] active:bg-[#f1f5f9] focus-visible:ring-2 focus-visible:ring-[#2563EB] transition-colors"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={loadSample}
                  className="rounded-lg border border-[#E5E7EB] bg-white px-6 py-2.5 text-sm font-medium text-[#14213D] hover:bg-[#E5E7EB] active:bg-[#f1f5f9] focus-visible:ring-2 focus-visible:ring-[#2563EB] transition-colors"
                >
                  Load Sample
                </button>
                <button
                  type="button"
                  onClick={swapDirection}
                  aria-label="Swap conversion direction"
                  className="rounded-lg border border-[#E5E7EB] bg-white px-6 py-2.5 text-sm font-medium text-[#14213D] hover:bg-[#E5E7EB] active:bg-[#f1f5f9] focus-visible:ring-2 focus-visible:ring-[#2563EB] transition-colors"
                >
                  Swap Direction
                </button>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-3 rounded-lg border border-[#fca5a5] bg-[#fee2e2]/60 p-3.5 text-sm text-[#dc2626]"
                >
                  {error}
                </div>
              )}
            </form>

            <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
              <label
                htmlFor="converter-output"
                className="block mb-1.5 text-sm font-medium text-[#14213D]"
              >
                {outputLabel}
              </label>
              <div className="flex flex-col sm:flex-row sm:items-end gap-3">
                <textarea
                  id="converter-output"
                  readOnly
                  rows={isBinary ? 6 : 4}
                  value={output}
                  placeholder={outputPlaceholder}
                  className="flex-1 rounded-lg border border-[#E5E7EB] bg-white p-4 font-mono text-sm text-[#14213D]"
                />
                <button
                  onClick={copyResult}
                  disabled={!output}
                  className="shrink-0 rounded-lg border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-medium text-[#2563EB] hover:bg-[#E5E7EB] active:bg-[#f1f5f9] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-[#2563EB] transition-colors"
                >
                  Copy Result
                </button>
              </div>
              {copyStatus === "copied" && (
                <p className="mt-3 text-sm text-[#16a34a]">
                  Copied to clipboard
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-2xl">
          <p className="text-[#14213D]">
            Convert binary code into readable text with our free Binary to Text
            Converter. Enter binary numbers using 8-bit groups or a continuous
            binary string to decode them into text instantly. You can also use
            the text to binary converter to encode regular text into binary
            code. This online binary translator works directly in your browser
            without registration or an external API.
          </p>
        </div>
      </section>

      <section className="px-4 py-8 sm:py-12 bg-[#F8FAFC]">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#14213D] mb-4">
            How Binary to Text Conversion Works
          </h2>
          <p className="text-[#14213D] mb-4">
            Binary code represents text using sequences of zeros and ones. Each
            group of 8 bits — one byte — corresponds to a single character.
            When you enter binary code, the converter reads each 8-bit group,
            turns it into a number, and maps that number to a character using
            the UTF-8 standard. This means letters, numbers, punctuation, and
            even emoji can all be written in binary form.
          </p>
          <p className="text-[#14213D] mb-0">
            You can enter binary with spaces between each byte, like
            <code className="font-mono text-sm">01001000 01101001</code>, or as
            one continuous string such as
            <code className="font-mono text-sm">0100100001101001</code>. Both
            approaches produce the same result as long as the total number of
            bits divides evenly by eight.
          </p>
        </div>
      </section>

      <section className="px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#14213D] mb-4">
            Convert Text Into Binary
          </h2>
          <p className="text-[#14213D] mb-4">
            Every character you type has a numeric code behind it. The text to
            binary converter looks up that code point, converts it into an
            8-bit binary sequence, and displays the result with spaces between
            each byte. This works for English words, accented letters, and
            symbols supported by UTF-8 encoding.
          </p>
          <p className="text-[#14213D] mb-0">
            Switch the direction selector to &quot;Text to Binary&quot;, type your
            message, and click Convert. Each character becomes its own 8-bit
            group, ready to copy or share.
          </p>
        </div>
      </section>

      <section className="px-4 py-8 sm:py-12 bg-[#F8FAFC]">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#14213D] mb-4">
            Practical Uses of Binary Conversion
          </h2>
          <ul className="list-disc list-inside text-[#14213D] space-y-2 mb-0">
            <li>Decoding binary data from computer science coursework</li>
            <li>Understanding how text is represented digitally in memory</li>
            <li>Working with encoded messages and puzzles</li>
            <li>Learning about character encoding, bytes, and UTF-8</li>
            <li>Converting short text snippets for educational purposes</li>
          </ul>
        </div>
      </section>

      <section className="px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#14213D] mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            <details className="border border-[#E5E7EB] rounded-lg overflow-hidden">
              <summary
                className="flex items-center justify-between px-4 py-3 cursor-pointer list-none font-medium text-[#14213D] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                How does binary convert into text?
              </summary>
              <p className="px-4 pb-3 text-[#4b5563]">
                Each 8-bit group represents one character code in UTF-8. The
                converter reads each byte, converts it to a number, and maps
                that number to the corresponding character.
              </p>
            </details>
            <details className="border border-[#E5E7EB] rounded-lg overflow-hidden">
              <summary
                className="flex items-center justify-between px-4 py-3 cursor-pointer list-none font-medium text-[#14213D] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                What does an 8-bit binary sequence represent?
              </summary>
              <p className="px-4 pb-3 text-[#4b5563]">
                An 8-bit sequence is one byte — eight zeros and ones that
                together encode a single character, number, punctuation mark,
                or symbol.
              </p>
            </details>
            <details className="border border-[#E5E7EB] rounded-lg overflow-hidden">
              <summary
                className="flex items-center justify-between px-4 py-3 cursor-pointer list-none font-medium text-[#14213D] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                Can ordinary text be encoded as binary?
              </summary>
              <p className="px-4 pb-3 text-[#4b5563]">
                Yes. Switch to &quot;Text to Binary&quot; mode, enter your text, and the
                converter will encode each character into an 8-bit binary
                group separated by spaces.
              </p>
            </details>
            <details className="border border-[#E5E7EB] rounded-lg overflow-hidden">
              <summary
                className="flex items-center justify-between px-4 py-3 cursor-pointer list-none font-medium text-[#14213D] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                Does the converter handle Unicode characters and emoji?
              </summary>
              <p className="px-4 pb-3 text-[#4b5563]">
                Yes. It uses UTF-8 encoding, which supports international
                characters, accented letters, and emoji alongside standard
                English text.
              </p>
            </details>
            <details className="border border-[#E5E7EB] rounded-lg overflow-hidden">
              <summary
                className="flex items-center justify-between px-4 py-3 cursor-pointer list-none font-medium text-[#14213D] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                Why do some binary strings contain spaces?
              </summary>
              <p className="px-4 pb-3 text-[#4b5563]">
                Spaces separate each 8-bit byte to make the output easier to
                read. The converter also accepts continuous strings without
                spaces, as long as the total bit count divides evenly by
                eight.
              </p>
            </details>
            <details className="border border-[#E5E7EB] rounded-lg overflow-hidden">
              <summary
                className="flex items-center justify-between px-4 py-3 cursor-pointer list-none font-medium text-[#14213D] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                Does my input leave my browser?
              </summary>
              <p className="px-4 pb-3 text-[#4b5563]">
                No. All conversion happens locally in your web browser. Nothing
                is uploaded to a server or sent over the network.
              </p>
            </details>
          </div>
        </div>
      </section>
    </main>
  );
}
