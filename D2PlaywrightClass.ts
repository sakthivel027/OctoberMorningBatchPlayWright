//D2PlaywrightClass.ts
**test_fixtureDemo.py**
import pytest
	
@pytest.fixture()	
def setup():
	print("I will be executing first")
	yield
	print("I will be executing last")
	
def test_fixtureDemo(setup):
	print("I will be execute steps in fixtureDemo method")
def test_fixtureDemo1(setup):
	print("I will be execute steps in fixtureDemo method")
def test_fixtureDemo2(setup):
	print("I will be execute steps in fixtureDemo method")
def test_fixtureDemo3(setup):
	print("I will be execute steps in fixtureDemo method")
