const fs = require('fs');
const f = 'src/curriculum/python/content/unit_25/25.6_project_api_weather_dashboard.json';
const d = JSON.parse(fs.readFileSync(f, 'utf8'));
for (const it of d.items) {
  if (it.id === '25.6_q23') {
    it.solution_code = 'items = [1, 2, 3, 4]\nres = [x * 2 for x in items]\nprint(res)';
    it.test_cases = [{ input: '', expectedOutput: '[2, 4, 6, 8]', description: 'Verify doubled items' }];
  } else if (it.id === '25.6_q24') {
    it.test_cases = [{ input: '', expectedOutput: '', assertionPython: "assert execute_25_6_workflow([' a ', ' b']) == ['a', 'b']", description: 'Verify workflow' }];
  } else if (it.id === '25.6_q26') {
    it.test_cases = [{ input: '', expectedOutput: '', assertionPython: "assert fetch_weather('london') == {'status': 'ok'}", description: 'Verify fetch_weather' }];
  } else if (it.id === '25.6_q29') {
    it.test_cases = [{ input: '', expectedOutput: '', assertionPython: "update_cache('tokyo', {'temp': 20}); assert get_cached_weather('tokyo') == {'temp': 20}", description: 'Verify weather cache' }];
  } else if (it.id === '25.6_q30') {
    it.solution_code = 'def format_forecast(city: str, temp_k: float) -> str:\n    c = round(temp_k - 273.15, 1)\n    return f"{city}: {c}C"\n';
    it.test_cases = [{ input: '', expectedOutput: '', assertionPython: "assert format_forecast('London', 293.15) == 'London: 20.0C'", description: 'Verify forecast formatter' }];
  }
}
fs.writeFileSync(f, JSON.stringify(d, null, 2));
console.log('Fixed 25.6 remaining items');
