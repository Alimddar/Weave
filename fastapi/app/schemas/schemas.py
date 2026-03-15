from typing import List, Optional
from pydantic import BaseModel, Field, ConfigDict

# ---------------------------------------------------------
# Incoming Schemas (From Spring Boot to FastAPI)
# ---------------------------------------------------------

class ExternalLink(BaseModel):
    platform: str
    url: str

class ProjectShowcase(BaseModel):
    title: str
    description: str

class EnrichedProfilePayload(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    user_id: str = Field(..., alias="userId")
    event_id: str = Field(..., alias="eventId")
    name: str = Field(..., description="User's full name")
    bio: Optional[str] = None
    company: Optional[str] = None
    job_title: Optional[str] = Field(None, alias="jobTitle")
    goals: Optional[str] = Field(None, description="What the user hopes to achieve")
    looking_for: Optional[str] = Field(None, alias="lookingFor", description="Who they want to meet")
    offering: Optional[str] = Field(None, description="What they can offer to others")
    skills: List[str] = Field(default_factory=list, description="Array of skills extracted")
    links: List[ExternalLink] = Field(default_factory=list)
    projects: List[ProjectShowcase] = Field(default_factory=list)


# ---------------------------------------------------------
# Outgoing Schemas (From FastAPI back to Spring Boot)
# ---------------------------------------------------------

class IcebreakerResponse(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    prompt_text: str = Field(..., alias="promptText")
    ai_reasoning: str = Field(..., alias="aiReasoning")

class GroupResponse(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    name: str
    ai_matching_reason: str = Field(..., alias="aiMatchingReason")
    user_ids: List[str] = Field(..., alias="userIds")
    icebreaker: Optional[IcebreakerResponse] = None

class GroupAssignmentPayload(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    event_id: str = Field(..., alias="eventId")
    groups: List[GroupResponse]
