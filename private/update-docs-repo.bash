#!/bin/bash
cp docs/.vitepress/dist/* ../pms-docs/docs -R \
&& cd ../pms-docs/docs \
&& git add * \
&& git commit -m 'Update docs' \
&& git push;
