"""Browser regression tests: pip install selenium; python tests/localization.py"""
from pathlib import Path
import time
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
import tempfile
from selenium.webdriver.support.ui import WebDriverWait
options=webdriver.ChromeOptions()
options.add_argument('--headless=new')
options.add_argument('--window-size=1366,900')
options.set_capability('goog:loggingPrefs',{'browser':'ALL'})
b=webdriver.Chrome(options=options)
URL=Path(__file__).resolve().parents[1].joinpath('index.html').as_uri()
def js(code):return b.execute_script('return '+code)
def run(code):b.execute_script(code)
def fill(selector,value):b.execute_script('const e=document.querySelector(arguments[0]);e.value=arguments[1];e.dispatchEvent(new Event("input"))',selector,value)
def wait(screen):WebDriverWait(b,10).until(lambda _:js('page')==screen)
try:
 b.get(URL)
 assert js('db.locale')=='th'
 run("setLocale('en')");b.refresh();assert js('db.locale')=='en'
 old={'name':'Legacy Name','light':True,'records':[{'c':1,'date':'unparseable date','a':['A','B']}],'draft':{'c':2,'i':0,'a':['old draft','']}}
 b.execute_script('localStorage.setItem("ix-demo-v1",JSON.stringify(arguments[0]))',old);b.refresh()
 assert js('db.name')=='Legacy Name' and js('db.light') and js('db.locale')=='th'
 assert js('d.questionLocales')==['en','en']
 run("render('Session');setLocale('en')");assert js("document.querySelector('textarea').value")=='old draft'
 run("render('Account')");fill('#name','  ชื่อยังไม่บันทึก  ');run("setLocale('th')");assert js("document.querySelector('#name').value")=='  ชื่อยังไม่บันทึก  '
 run("render('History')");fill('#search','การตลาด');run("filter='1';filterRows();setLocale('en')")
 assert js("document.querySelector('#search').value")=='การตลาด' and js("document.querySelector('#category').value")=='1'
 assert js("[...document.querySelectorAll('#list .item')].filter(e=>!e.hidden).length")==1
 run("idx=0;render('Result')");assert 'unparseable date' in js('main.textContent')
 run("setLocale('th');cat=0;render('Practice');confirmStart();setLocale('en')")
 assert js('modal.open') and 'Starting again' in js('modal.textContent')
 run('acceptDialog()')
 answer='  คำตอบ <script>alert(1)</script> & "test"\nบรรทัดที่สอง  '
 fill('textarea',answer);run("setLocale('th')")
 assert js("document.querySelector('textarea').value")==answer
 run("next();leave();setLocale('en')");time.sleep(1.6);assert js('page')=='Busy' and js('modal.open');run("closeDialog()");wait('Session');assert js('d.i')==1
 run('fillSample();next()');assert js('page')=='Review'
 assert js("document.querySelector('.answer').textContent")==answer
 run("setLocale('th');edit(0)");assert js("document.querySelector('h1').textContent").startswith('ช่วยแนะนำ')
 run("render('Review');submit();setLocale('en');setLocale('th')");wait('Result')
 assert js('db.records.length')==2 and js('db.records[0].questionLocales')==['th','en']
 assert js('db.records[0].a[0]')==answer and js("document.querySelectorAll('.answer script').length")==0
 time.sleep(3.5);assert js('db.records.length')==2
 # Actual keyboard activation of the locale button, including modal focus.
 run("render('Home');setLocale('th')")
 button=b.find_element(By.CSS_SELECTOR,'.languages button[lang="en"]')
 button.send_keys(Keys.ENTER)
 assert js('db.locale')=='en'
 run("cat=0;render('Practice');confirmStart()")
 b.find_element(By.CSS_SELECTOR,'dialog .languages button[lang="th"]').send_keys(Keys.ENTER)
 assert js('modal.contains(document.activeElement)') and js('db.locale')=='th'
 b.switch_to.active_element.send_keys(Keys.TAB)
 assert js('modal.contains(document.activeElement)')
 run('closeDialog()')
 for width in [375,820,1366]:
  b.execute_cdp_cmd('Emulation.setDeviceMetricsOverride',{'width':width,'height':900,'deviceScaleFactor':1,'mobile':False})
  for locale in ['th','en']:
   for light in [True,False]:
    for screen in ['Home','Practice','Session','Review','Busy','Result','History','Account']:
     b.execute_script('db.locale=arguments[0];db.light=arguments[1];d={c:0,i:0,a:["test","test"],questionLocales:["th","en"]};render(arguments[2])',locale,light,screen)
     assert js('document.documentElement.scrollWidth<=innerWidth'),(width,locale,light,screen)
 b.execute_cdp_cmd('Emulation.setDeviceMetricsOverride',{'width':375,'height':900,'deviceScaleFactor':1,'mobile':False})
 run("db.locale='th';db.light=false;render('Home')")
 time.sleep(.6)
 b.save_screenshot(str(Path(tempfile.gettempdir())/'interviewx-th-375.png'))
 for width,screen,light in [(375,'Session',False),(820,'Result',True),(1366,'Home',True)]:
  b.execute_cdp_cmd('Emulation.setDeviceMetricsOverride',{'width':width,'height':900,'deviceScaleFactor':1,'mobile':False})
  b.execute_script('db.light=arguments[0];render(arguments[1])',light,screen)
  time.sleep(.6)
  b.save_screenshot(str(Path(tempfile.gettempdir())/f'interviewx-{screen}-{width}.png'))
 b.execute_cdp_cmd('Network.enable',{})
 b.execute_cdp_cmd('Network.emulateNetworkConditions',{'offline':True,'latency':0,'downloadThroughput':0,'uploadThroughput':0})
 b.refresh()
 b.execute_async_script('document.fonts.ready.then(()=>arguments[0]())')
 assert js('document.fonts.check(\'400 16px "Noto Sans Thai"\',"กี่")')
 assert js('document.fonts.check(\'600 16px "Inter"\',"123ABC")')
 run("Object.defineProperty(Storage.prototype,'setItem',{value(){throw Error('blocked')}});setLocale('en');setLocale('th')")
 assert js('db.locale')=='th' and not js('saved')
 b.refresh();run("db.locale='invalid';localStorage.setItem('ix-demo-v1',JSON.stringify(db))");b.refresh()
 assert js('db.locale')=='th'
 b.execute_cdp_cmd('Page.addScriptToEvaluateOnNewDocument',{'source':"Object.defineProperty(Storage.prototype,'getItem',{value(){throw Error('blocked')}})"})
 b.refresh();assert js('db.locale')=='th'
 run("setLocale('en')");assert js('db.locale')=='en'
 assert not [e for e in b.get_log('browser') if e['level']=='SEVERE']
 print('PASS: migration, persistence, dialogs, drafts, name, filtering, full flow, busy switches, exact answers, 96 responsive combinations, offline fonts, storage errors, console')
finally:b.quit()
