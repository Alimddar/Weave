package com.weave.exception;

public class UnauthorizedServiceCallException extends RuntimeException {

    public UnauthorizedServiceCallException(String message) {
        super(message);
    }
}
