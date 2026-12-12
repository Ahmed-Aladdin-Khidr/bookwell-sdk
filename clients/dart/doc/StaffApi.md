# bookwell_sdk.api.StaffApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**acceptInvitation**](StaffApi.md#acceptinvitation) | **POST** /invitations/accept |
[**createInvitation**](StaffApi.md#createinvitation) | **POST** /clinics/{clinicId}/invitations |
[**getInvitations**](StaffApi.md#getinvitations) | **GET** /clinics/{clinicId}/invitations |
[**getStaff**](StaffApi.md#getstaff) | **GET** /clinics/{clinicId}/staff |
[**previewInvitation**](StaffApi.md#previewinvitation) | **POST** /invitations/preview |
[**removeStaff**](StaffApi.md#removestaff) | **DELETE** /clinics/{clinicId}/staff/{accountId} |
[**revokeInvitation**](StaffApi.md#revokeinvitation) | **DELETE** /clinics/{clinicId}/invitations/{invitationId} |


# **acceptInvitation**
> ClinicMembership acceptInvitation(invitationAccept)



Accept only as the verified intended email identity. Token goes in the body, never a query string. Replay cannot restore removed membership or another identity.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getStaffApi();
final InvitationAccept invitationAccept = ; // InvitationAccept |

try {
    final response = api.acceptInvitation(invitationAccept);
    print(response);
} on DioException catch (e) {
    print('Exception when calling StaffApi->acceptInvitation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **invitationAccept** | [**InvitationAccept**](InvitationAccept.md)|  |

### Return type

[**ClinicMembership**](ClinicMembership.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createInvitation**
> InvitationCreated createInvitation(clinicId, invitationCreate)



Owner-only email-bound invitation. Returns a private token for explicit sharing; sends no email. Retries reuse requestId. Links expire after 72 hours.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getStaffApi();
final int clinicId = 789; // int |
final InvitationCreate invitationCreate = ; // InvitationCreate |

try {
    final response = api.createInvitation(clinicId, invitationCreate);
    print(response);
} on DioException catch (e) {
    print('Exception when calling StaffApi->createInvitation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **invitationCreate** | [**InvitationCreate**](InvitationCreate.md)|  |

### Return type

[**InvitationCreated**](InvitationCreated.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getInvitations**
> InvitationsPage getInvitations(clinicId, limit, after)



### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getStaffApi();
final int clinicId = 789; // int |
final int limit = 56; // int |
final String after = after_example; // String |

try {
    final response = api.getInvitations(clinicId, limit, after);
    print(response);
} on DioException catch (e) {
    print('Exception when calling StaffApi->getInvitations: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **limit** | **int**|  | [optional] [default to 25]
 **after** | **String**|  | [optional]

### Return type

[**InvitationsPage**](InvitationsPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getStaff**
> StaffPage getStaff(clinicId, limit, after)



Owner-only staff listing. Patient memberships are excluded.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getStaffApi();
final int clinicId = 789; // int |
final int limit = 56; // int |
final int after = 789; // int |

try {
    final response = api.getStaff(clinicId, limit, after);
    print(response);
} on DioException catch (e) {
    print('Exception when calling StaffApi->getStaff: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **limit** | **int**|  | [optional] [default to 25]
 **after** | **int**|  | [optional] [default to 0]

### Return type

[**StaffPage**](StaffPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **previewInvitation**
> InvitationPreview previewInvitation(invitationAccept)



Verified intended recipient can review the clinic and role before joining. No mutation.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getStaffApi();
final InvitationAccept invitationAccept = ; // InvitationAccept |

try {
    final response = api.previewInvitation(invitationAccept);
    print(response);
} on DioException catch (e) {
    print('Exception when calling StaffApi->previewInvitation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **invitationAccept** | [**InvitationAccept**](InvitationAccept.md)|  |

### Return type

[**InvitationPreview**](InvitationPreview.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **removeStaff**
> ActionResult removeStaff(clinicId, accountId)



Owner-only removal. Cannot remove an owner. Revokes accepted invitation replay.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getStaffApi();
final int clinicId = 789; // int |
final int accountId = 789; // int |

try {
    final response = api.removeStaff(clinicId, accountId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling StaffApi->removeStaff: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **accountId** | **int**|  |

### Return type

[**ActionResult**](ActionResult.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **revokeInvitation**
> ActionResult revokeInvitation(clinicId, invitationId)



### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getStaffApi();
final int clinicId = 789; // int |
final String invitationId = invitationId_example; // String |

try {
    final response = api.revokeInvitation(clinicId, invitationId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling StaffApi->revokeInvitation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **invitationId** | **String**|  |

### Return type

[**ActionResult**](ActionResult.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
