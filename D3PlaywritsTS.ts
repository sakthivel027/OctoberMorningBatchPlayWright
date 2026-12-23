//D3PlaywritsTS.ts files
//**test_demo2.py**
import pytest

@pytest.mark.smoke
@pytest.mark.skip
def test_firstProgram():
	msg = "Hello" #operations
	assert msg == "Hi", "Test FAILED because strings do not match"

@pytest.mark.xfail	
def test_SecondCreditCard():
	a = 4
	b = 6
	assert a+2 == 6, "Addition do not match"
	print("Good Morning")
	
@pytest.fixture()	
def setup():
	print("I will be executing first")

def test_fixtureDemo():
	print("I will be executing first")
