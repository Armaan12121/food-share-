import zipfile, xml.etree.ElementTree as ET
def main():
    try:
        docx = zipfile.ZipFile(r'c:\Users\saitb\Downloads\CT2-Question.docx')
        tree = ET.XML(docx.read('word/document.xml'))
        ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
        res = []
        for p in tree.findall('.//w:p', ns):
            texts = [t.text for t in p.findall('.//w:t', ns) if t.text]
            if texts:
                res.append(''.join(texts))
        with open('docx_content.txt', 'w', encoding='utf-8') as f:
            f.write('\n'.join(res))
    except Exception as e:
        print(e)

if __name__ == '__main__':
    main()
