#!/bin/zsh
cd -- "${0:A:h}" || exit 1
if [[ -x /Library/Frameworks/Python.framework/Versions/3.14/bin/python3 ]]; then
  /Library/Frameworks/Python.framework/Versions/3.14/bin/python3 abrir_astralia.py
else
  python3 abrir_astralia.py
fi
if [[ $? -ne 0 ]]; then
  printf '\nNo se pudo abrir Astralia. Revisa el mensaje anterior. Pulsa Intro para cerrar.\n'
  read -r
fi
