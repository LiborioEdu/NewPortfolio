import re

with open('app/page.tsx', 'r') as f:
    jsx = f.read()

# Replace HTML comments <!-- ... --> with JSX comments {/* ... */}
jsx = re.sub(r'<!--(.*?)-->', r'{/*\1*/}', jsx, flags=re.DOTALL)

with open('app/page.tsx', 'w') as f:
    f.write(jsx)

