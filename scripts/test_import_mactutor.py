import unittest
from import_mactutor import Page, people_from, events_from, periods_from

def parse(html):
    page = Page()
    page.feed(html)
    return page

class ImportTests(unittest.TestCase):
    def test_dates(self):
        rows = people_from(parse('<ul><li>(325 BC - 265 BC) <a href="/Biographies/Euclid/">Euclid</a></li><li>(1950 - ) <a href="/Biographies/Test/">Test</a></li></ul>'))
        self.assertEqual([(r["birth"],r["death"]) for r in rows], [(-325,-265),(1950,None)])
    def test_period(self):
        self.assertEqual(periods_from(parse('<a href="../1/">30000 BC - 500 BC</a>'))[0]["start"], -30000)
    def test_events(self):
        rows = events_from(parse('<h4>-1950</h4><ul><li>Quadratic equations</li></ul><h4>2018</h4><ul><li>A prime</li></ul>'), "https://mathshistory.st-andrews.ac.uk/Chronology/1/")
        self.assertEqual([r["year"] for r in rows], [-1950,2018])

if __name__ == "__main__":
    unittest.main()
