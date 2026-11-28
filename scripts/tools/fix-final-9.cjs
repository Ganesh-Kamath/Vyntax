const fs = require('fs');
const fixes = [
  ['src/curriculum/python/content/unit_11/11.3_parameters_and_arguments.json', '11.3_q29', "assert 'due_date' in _raw_stdout"],
  ['src/curriculum/python/content/unit_12/12.3_common_built_in_exceptions.json', '12.3_q27', "assert 'apple' in _raw_stdout"],
  ['src/curriculum/python/content/unit_13/13.1_reading_text_files.json', '13.1_q19', "assert 'apple' in _raw_stdout"],
  ['src/curriculum/python/content/unit_13/13.1_reading_text_files.json', '13.1_q22', "assert 'System OK' in _raw_stdout"],
  ['src/curriculum/python/content/unit_13/13.1_reading_text_files.json', '13.1_q25', "assert 'apple' in _raw_stdout"],
  ['src/curriculum/python/content/unit_13/13.3_the_with_statement.json', '13.3_q20', "assert 'System OK' in _raw_stdout"],
  ['src/curriculum/python/content/unit_17/17.1_importing_modules.json', '17.1_q27', "assert 'Year:' in _raw_stdout and 'Day:' in _raw_stdout"],
  ['src/curriculum/python/content/unit_22/22.3_custom_context_managers.json', '22.3_q19', "assert 'apple' in _raw_stdout"],
  ['src/curriculum/python/content/unit_23/23.5_memory_efficiency.json', '23.5_q20', "assert 'apple' in _raw_stdout"]
];
for (const [file, id, assertion] of fixes) {
  const d = JSON.parse(fs.readFileSync(file, 'utf8'));
  const it = d.items.find(x => x.id === id);
  if (it) {
    it.test_cases = [{ input: '', expectedOutput: '', assertionPython: assertion, description: 'Deterministic output check' }];
    fs.writeFileSync(file, JSON.stringify(d, null, 2));
  }
}
console.log('Fixed all 9 date/file-append items!');
