<!DOCTYPE html>
<html>

<head>
    <title>New Inquiry</title>
</head>

<body style="font-family: sans-serif; line-height: 1.6;">
    <h2>New Inquiry Received</h2>
    <p><strong>Name:</strong> {{ $details['name'] }}</p>
    <p><strong>Email:</strong> {{ $details['email'] }}</p>
    <p><strong>Message:</strong></p>
    <p>{{ $details['message'] }}</p>
    <hr>
    <p>This mail was sent from NH Signature Interiors Contact Form.</p>
</body>

</html>