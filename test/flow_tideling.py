from playwright.sync_api import expect

def run(p,narrow,snap,out):
    el=p.locator
    def click(q):el(q).click()
    expect(el('#moves')).to_have_text('00')
    p.evaluate('document.fonts.ready')
    p.wait_for_timeout(450)
    snap('ruins',{'board':'#board','hint':'#hint','name':'#picker','wait':'#wait'})
    click('#audio')
    click('#hint')
    expect(el('#message')).to_contain_text('Move one stone right')
    click('#help')
    expect(el('#guide')).to_be_visible()
    p.keyboard.press('Escape')
    bounds=el('#board').bounding_box()
    def focus(i):
        return dict(x=bounds['width']*(112+i%7*196)/1400,y=bounds['height']*(260+i//7*186)/960)
    el('#board').click(position=focus(17))
    expect(el('#moves')).to_have_text('01')
    click('#undo')
    click('#wait')
    expect(el('#moves')).to_have_text('01')
    click('#restart')
    expect(el('#moves')).to_have_text('00')
    paths=p.evaluate("async()=>{const m=await import('./rules.mjs');return m.levels.map(l=>m.solve(l))}")
    assert len(paths)==12
    for idx,path in enumerate(paths):
        if idx and idx!=1:
            click('#picker')
            el('#levels button').nth(idx).click()
        for j,d in enumerate(path):
            if d=='wait':click('#wait')
            elif narrow and idx<2:click('[data-key='+d+']')
            else:p.keyboard.press('Arrow'+d.capitalize())
            if (idx,j) in ((0,4),(1,5),(3,3),(11,6)):
                p.wait_for_timeout(270)
                snap(['echo','still','bridge','stars'][(0,1,3,11).index(idx)],{'board':'#board'})
        expect(el('#clear')).to_be_visible()
        expect(el('#result')).to_contain_text(str(len(path))+' moves')
        if idx==0:
            snap('won')
            click('#advance')
        elif idx<11:p.keyboard.press('Escape')
    expect(el('#cleared')).to_have_text('Home at last')
    click('#advance')
    expect(el('#summary')).to_contain_text('12 / 12')
    snap('menu')
    p.reload()
    click('#picker')
    expect(el('#summary')).to_contain_text('12 / 12')
    p.keyboard.press('Escape')
