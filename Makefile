.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1069 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1069 demo

grafico:
	./bin/ara1069 grafico > assets/grafico.svg

serve:
	./bin/ara1069 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1069 grafico > /tmp/ara1069-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1069-grafico-check.svg
	./bin/ara1069 demo > /dev/null
	./bin/ara1069 simulate exemplo/cenario.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
