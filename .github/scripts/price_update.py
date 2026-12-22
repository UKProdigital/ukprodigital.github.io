import io

def edit(path, reps):
    with io.open(path, encoding='utf-8') as f:
        s = f.read()
    for old, new, n in reps:
        c = s.count(old)
        assert c == n, (path, old, c, n)
        s = s.replace(old, new)
    with io.open(path, 'w', encoding='utf-8', newline='') as f:
        f.write(s)
    print('ok', path)

edit('index.html', [
    ('<td>Consultant Licence, up to 10 client businesses</td><td>£399</td>', '<td>Consultant Licence, up to 10 client businesses</td><td>£299</td>', 1),
    ('<td>Firm Licence, up to 10 sites (106-page PDF)</td><td>£129</td>', '<td>Firm Licence, up to 10 sites (106-page PDF)</td><td>£99</td>', 1),
    ('<td>Ten-Branch Licence, up to 10 branches</td><td>£399</td>', '<td>Ten-Branch Licence, up to 10 branches</td><td>£299</td>', 1),
    ('<td>Firm Licence, up to 10 offices</td><td>£399</td>', '<td>Firm Licence, up to 10 offices</td><td>£299</td>', 1),
    ('<td>Firm Licence, editable Word, up to 200 families</td><td>£149</td>', '<td>Firm Licence, editable Word, up to 200 families</td><td>£99</td>', 1),
    ('<td>Firm/adviser licence, up to five named users in one business</td><td>£149</td>', '<td>Firm/adviser licence, up to five named users in one business</td><td>£99</td>', 1),
    ('Firm/adviser licence, up to five named users in one business &mdash; £149', 'Firm/adviser licence, up to five named users in one business &mdash; £99', 1),
    ('<div class="price">£149<small>one branch</small></div>', '<div class="price">£99<small>one branch</small></div>', 1),
    ('<div class="price">£149<small>one practice</small></div>', '<div class="price">£99<small>one practice</small></div>', 1),
    ('<div class="price">£149<small>single business</small></div>', '<div class="price">£99<small>single business</small></div>', 1),
    ('View the pack &mdash; £149', 'View the pack &mdash; £99', 3),
    ('Ten-Branch Licence &mdash; £399', 'Ten-Branch Licence &mdash; £299', 1),
    ('Firm Licence, up to ten offices &mdash; £399', 'Firm Licence, up to ten offices &mdash; £299', 1),
    ('Firm Licence, editable Word, up to 200 families &mdash; £149', 'Firm Licence, editable Word, up to 200 families &mdash; £99', 1),
    ('Firm Licence (up to 10 sites) &mdash; £129', 'Firm Licence (up to 10 sites) &mdash; £99', 1),
    ('Consultant Licence, 10 businesses &mdash; £399', 'Consultant Licence, 10 businesses &mdash; £299', 1),
])

edit('videos.html', [
    ('£19 once for the family pack. £149 once for a firm licence, up to 200 families in total.', '£19 once for the family pack. £99 once for a firm licence, up to 200 families in total.', 1),
    ('<strong>£149 once</strong> for a firm/adviser licence', '<strong>£99 once</strong> for a firm/adviser licence', 1),
    ('Firm/adviser licence, up to five named users &middot; £149', 'Firm/adviser licence, up to five named users &middot; £99', 1),
])

edit('videos.js', [
    ("£19 once for the family pack. £149 once for a firm licence, up to 200 families in total.", "£19 once for the family pack. £99 once for a firm licence, up to 200 families in total.", 1),
    ("£29 once for one site. £129 once for one business, up to ten sites.", "£29 once for one site. £99 once for one business, up to ten sites.", 1),
    ("pickerPrice: '£149 one business'", "pickerPrice: '£99 one business'", 1),
    ("£149 once for one business. £399 once for a consultant licence covering ten businesses.", "£99 once for one business. £299 once for a consultant licence covering ten businesses.", 1),
    ("secondaryText: 'View the pack · £149'", "secondaryText: 'View the pack · £99'", 1),
    ("pickerPrice: '£149 one practice'", "pickerPrice: '£99 one practice'", 1),
    ("£149 once for one practice. £399 once for one firm licence, up to ten offices.", "£99 once for one practice. £299 once for one firm licence, up to ten offices.", 1),
    ("primaryText: 'View the pack · £149'", "primaryText: 'View the pack · £99'", 2),
    ("pickerPrice: '£149 one branch'", "pickerPrice: '£99 one branch'", 1),
    ("£149 once for one branch. £399 once for a ten-branch licence.", "£99 once for one branch. £299 once for a ten-branch licence.", 1),
])

edit('guides/ai-governance-small-firm.html', [('&pound;149', '&pound;99', 2)])
edit('guides/difficult-conversation-at-work.html', [('Firm Licence (up to 10 sites) &mdash; &pound;129', 'Firm Licence (up to 10 sites) &mdash; &pound;99', 1)])
edit('blog/letting-agent-compliance-checks.html', [
    ('It is £149:', 'It is £99:', 1),
    ('<strong>Price:</strong> &pound;149,', '<strong>Price:</strong> &pound;99,', 1),
    ('See the Letting Agent Pack: &pound;149', 'See the Letting Agent Pack: &pound;99', 1),
])
edit('blog/your-team-is-already-using-ai.html', [
    ('It is £149:', 'It is £99:', 1),
    ('<strong>Price:</strong> &pound;149,', '<strong>Price:</strong> &pound;99,', 1),
    ('See the pack: &pound;149', 'See the pack: &pound;99', 1),
])
edit('blog/money-laundering-checks-hmrc.html', [
    ('It is £149:', 'It is £99:', 1),
    ('<strong>Price:</strong> &pound;149,', '<strong>Price:</strong> &pound;99,', 1),
    ('See the Accountancy AML Pack: &pound;149', 'See the Accountancy AML Pack: &pound;99', 1),
])
edit('blog/the-conversation-you-keep-putting-off-at-work.html', [('Firm Licence (up to 10 sites): &pound;129', 'Firm Licence (up to 10 sites): &pound;99', 1)])
