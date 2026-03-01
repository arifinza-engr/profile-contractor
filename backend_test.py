import requests
import sys
from datetime import datetime
import uuid

class AureliusAPITester:
    def __init__(self, base_url="https://build-premium-3.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_base = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None, expected_fields=None):
        """Run a single API test"""
        url = f"{self.api_base}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            result = {
                'test_name': name,
                'method': method,
                'endpoint': endpoint,
                'expected_status': expected_status,
                'actual_status': response.status_code,
                'success': success,
                'response_data': None,
                'error': None
            }

            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                
                # Parse response if successful
                try:
                    response_data = response.json()
                    result['response_data'] = response_data
                    print(f"   Response: {response_data}")
                    
                    # Check expected fields if provided
                    if expected_fields:
                        for field in expected_fields:
                            if field not in response_data:
                                print(f"   ⚠️  Warning: Expected field '{field}' not in response")
                    
                except Exception as e:
                    print(f"   Warning: Could not parse JSON response: {e}")
                    
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    result['error'] = error_data
                    print(f"   Error: {error_data}")
                except:
                    result['error'] = response.text
                    print(f"   Error: {response.text}")

            self.test_results.append(result)
            return success, result.get('response_data', {})

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            result = {
                'test_name': name,
                'method': method,
                'endpoint': endpoint,
                'success': False,
                'error': str(e)
            }
            self.test_results.append(result)
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test(
            "API Root",
            "GET",
            "",
            200,
            expected_fields=['message', 'status']
        )

    def test_health_check(self):
        """Test health check endpoint"""
        return self.run_test(
            "Health Check",
            "GET", 
            "health",
            200,
            expected_fields=['status', 'service']
        )

    def test_contact_form_valid(self):
        """Test valid contact form submission"""
        test_data = {
            "name": "John Doe",
            "email": "john.doe@test.com",
            "phone": "+62 812 3456 7890",
            "company": "Test Company",
            "message": "This is a test message for Aurelius Prime Construction. We are interested in your services."
        }
        
        return self.run_test(
            "Contact Form - Valid Data",
            "POST",
            "contact",
            200,
            data=test_data,
            expected_fields=['id', 'status', 'message', 'timestamp']
        )

    def test_contact_form_minimal(self):
        """Test contact form with minimal required fields"""
        test_data = {
            "name": "Jane Smith",
            "email": "jane.smith@example.com",
            "message": "Minimal test message for construction inquiry."
        }
        
        return self.run_test(
            "Contact Form - Minimal Required Fields",
            "POST",
            "contact",
            200,
            data=test_data,
            expected_fields=['id', 'status', 'message', 'timestamp']
        )

    def test_contact_form_invalid_email(self):
        """Test contact form with invalid email"""
        test_data = {
            "name": "Test User",
            "email": "invalid-email",
            "message": "Test message with invalid email format."
        }
        
        return self.run_test(
            "Contact Form - Invalid Email",
            "POST",
            "contact",
            422,  # Validation error
            data=test_data
        )

    def test_contact_form_missing_required(self):
        """Test contact form with missing required fields"""
        test_data = {
            "email": "test@example.com"
            # Missing name and message
        }
        
        return self.run_test(
            "Contact Form - Missing Required Fields",
            "POST",
            "contact",
            422,  # Validation error
            data=test_data
        )

    def test_get_submissions(self):
        """Test get contact submissions endpoint"""
        return self.run_test(
            "Get Contact Submissions",
            "GET",
            "contact/submissions",
            200
        )

    def print_summary(self):
        """Print test summary"""
        print(f"\n{'='*50}")
        print(f"📊 Test Summary")
        print(f"{'='*50}")
        print(f"Tests Run: {self.tests_run}")
        print(f"Tests Passed: {self.tests_passed}")
        print(f"Tests Failed: {self.tests_run - self.tests_passed}")
        print(f"Success Rate: {(self.tests_passed/self.tests_run*100):.1f}%")
        
        # Show failed tests
        failed_tests = [result for result in self.test_results if not result['success']]
        if failed_tests:
            print(f"\n❌ Failed Tests:")
            for test in failed_tests:
                print(f"  - {test['test_name']}: {test.get('error', 'Status code mismatch')}")

def main():
    print("🚀 Starting Aurelius Prime Construction API Tests")
    print("=" * 60)
    
    # Initialize tester with public endpoint
    tester = AureliusAPITester()
    
    # Run all tests
    test_methods = [
        tester.test_root_endpoint,
        tester.test_health_check,
        tester.test_contact_form_valid,
        tester.test_contact_form_minimal,
        tester.test_contact_form_invalid_email,
        tester.test_contact_form_missing_required,
        tester.test_get_submissions
    ]
    
    for test_method in test_methods:
        try:
            test_method()
        except Exception as e:
            print(f"❌ Test execution error: {e}")
    
    # Print summary
    tester.print_summary()
    
    # Return appropriate exit code
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())