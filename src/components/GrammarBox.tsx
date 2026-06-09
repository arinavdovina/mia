export default function GrammarBox() {
  return (
    <div className="mb-8 rounded-2xl border-2 border-sky-300 bg-sky-50 shadow overflow-hidden">
      <div className="flex items-center gap-3 bg-sky-500 px-5 py-3">
        <span className="text-2xl">📘</span>
        <h2 className="text-white font-extrabold text-lg tracking-wide">GRAMMAR REFERENCE BOX</h2>
        <span className="ml-auto text-white/80 text-xs font-semibold bg-white/20 px-3 py-1 rounded-full">Comparatives &amp; Superlatives</span>
      </div>
      <div className="p-5 grid md:grid-cols-2 gap-5 text-sm text-slate-800">
        {/* Forming */}
        <div>
          <h3 className="font-bold text-sky-700 mb-2 uppercase text-xs tracking-widest">Forming Comparatives</h3>
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-sky-100">
                <th className="border border-sky-200 px-2 py-1 text-left">Adjective type</th>
                <th className="border border-sky-200 px-2 py-1 text-left">Rule</th>
                <th className="border border-sky-200 px-2 py-1 text-left">Example</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["1 syllable", "add -er", "tall → taller"],
                ["ends in -e", "add -r", "large → larger"],
                ["vowel + consonant", "double consonant + -er", "hot → hotter"],
                ["ends in -y", "change y → i + -er", "busy → busier"],
                ["2+ syllables", "more + adjective", "modern → more modern"],
                ["irregular", "special form", "good → better / bad → worse"],
              ].map(([type, rule, ex]) => (
                <tr key={type} className="even:bg-sky-50">
                  <td className="border border-sky-200 px-2 py-1 font-medium">{type}</td>
                  <td className="border border-sky-200 px-2 py-1">{rule}</td>
                  <td className="border border-sky-200 px-2 py-1 italic text-sky-700">{ex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Superlatives */}
        <div>
          <h3 className="font-bold text-sky-700 mb-2 uppercase text-xs tracking-widest">Forming Superlatives</h3>
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-sky-100">
                <th className="border border-sky-200 px-2 py-1 text-left">Adjective type</th>
                <th className="border border-sky-200 px-2 py-1 text-left">Rule</th>
                <th className="border border-sky-200 px-2 py-1 text-left">Example</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["1 syllable", "the + adj + -est", "tall → the tallest"],
                ["ends in -e", "the + adj + -st", "large → the largest"],
                ["vowel + consonant", "double consonant + -est", "hot → the hottest"],
                ["ends in -y", "the + adj(-y→i) + -est", "busy → the busiest"],
                ["2+ syllables", "the most + adjective", "modern → the most modern"],
                ["irregular", "special form", "good → the best / bad → the worst"],
              ].map(([type, rule, ex]) => (
                <tr key={type} className="even:bg-sky-50">
                  <td className="border border-sky-200 px-2 py-1 font-medium">{type}</td>
                  <td className="border border-sky-200 px-2 py-1">{rule}</td>
                  <td className="border border-sky-200 px-2 py-1 italic text-sky-700">{ex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Usage */}
        <div className="md:col-span-2 bg-white rounded-xl border border-sky-200 p-4">
          <h3 className="font-bold text-sky-700 mb-2 uppercase text-xs tracking-widest">Usage Rules</h3>
          <div className="grid sm:grid-cols-3 gap-3 text-xs">
            <div className="bg-sky-50 rounded-lg p-3">
              <p className="font-bold text-sky-800 mb-1">Comparative + <span className="italic">than</span></p>
              <p>Compare two things or people.</p>
              <p className="italic text-sky-600 mt-1">"Sunny Bay is smaller <strong>than</strong> Palm Coast."</p>
            </div>
            <div className="bg-sky-50 rounded-lg p-3">
              <p className="font-bold text-sky-800 mb-1">The + Superlative + <span className="italic">of / in</span></p>
              <p>Describe the most extreme in a group.</p>
              <p className="italic text-sky-600 mt-1">"It's <strong>the best</strong> beach <strong>in</strong> Europe."</p>
            </div>
            <div className="bg-sky-50 rounded-lg p-3">
              <p className="font-bold text-sky-800 mb-1">(not) as + adj + <span className="italic">as</span></p>
              <p>Show things are (not) equal.</p>
              <p className="italic text-sky-600 mt-1">"June is <strong>not as hot as</strong> July."</p>
            </div>
          </div>
          <div className="mt-3 text-xs bg-amber-50 border border-amber-200 rounded-lg p-3">
            <span className="font-bold text-amber-700">⚠️ Common errors: </span>
            <span className="text-amber-900">❌ more bigger / more better / the most fast ✅ bigger / better / the fastest</span>
          </div>
        </div>
      </div>
    </div>
  );
}
